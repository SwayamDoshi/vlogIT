const axios = require("axios");
const VloggerRoute = require('../../../../components/routes/VloggerRoute');
const { useState,useEffect } = require('react');
const CourseCreateForm = require('../../../../components/forms/CourseCreateForm');
const Resize = require("react-image-file-resizer");
const { toast } = require("react-toastify");
const { useRouter } = require("next/router");
const {DeleteOutlined}= require('@ant-design/icons');
const {Modal}=require('antd');
const UpdateLessonForm= require('../../../../components/forms/UpdateLessonForm');


const CourseEdit = () => {
    //state
    const[values,setValues]=useState({
        name:'',
        description:'',
        category:'',
        price:'499',
        uploading:false,
        paid:true,
        loading:false,
        lessons:[],
    });
    const [image,setImage]=useState({});
    const[preview,setPreview]=useState('');
    const[uploadButtonText,setUploadButtonText]=useState('Upload Image');

    //state for lesson update
    const [visible,setVisible]=useState(false);
    const [current,setCurrent]=useState({});
    const [uploadVideoButtonText,setUploadVideoButtonText]=useState("Upload Video");
    const [progress,setProgress]=useState(0);
    const [uploading,setUploading]=useState(false);

    const router= useRouter();

    const {slug }= router.query;

    useEffect(()=>{
        if(slug){
            loadCourse();
        }
    },[slug]);

    const loadCourse = async()=>{
        const {data}= await axios.get(`/api/course/${slug}`);
        setValues(data);
        if (data && data.image) setImage(data.image);
    }

    const handleImage = (e)=>{
        let file=e.target.files[0]
        setPreview(window.URL.createObjectURL(file));
        setUploadButtonText(file.name);
        setValues({ ...values , loading:true});

        //resize of the image
        Resize.default.imageFileResizer(file,720,500,"JPEG",100,0,async (uri)=>{
        try {
            let {data}= await axios.post('/api/course/upload-image',{
            image:uri,
            });
            console.log("Image uploaded ==>> ",data);
            //set image in state
            setImage(data);
            setValues({ ...values , loading:false});
            toast("Image Uploaded");
        } catch (error) {
            console.log(error);
            setValues({ ...values , loading:false});
            toast("Image Upload Failed. Try again.");
        }
        })
    };

    const handleImageRemove =async(e)=>{
        console.log("remove imageeee");
        try {
        setValues({ ...values , loading:true});
        const res=await axios.post('/api/course/remove-image',{ image })
        setImage({});
        setPreview('');
        setUploadButtonText('Upload Image'); 
        setValues({ ...values , loading:false});
        toast("Image Deleted.");
        } catch (error) {
        console.log(error);
        setValues({ ...values , loading:false});
        toast("Image Deleted Failed. Try again.");
        }
    };

    const handleChange = (e) => {
        setValues({ ...values, [e.target.name]: e.target.value });
    };

    const handleSubmit =async(e) =>{
        e.preventDefault();
        //console.log(values);
        try {
            if (!values.name || !values.description || !values.category) {
                // Handle validation failure
                toast('All fields are required.');
                return;
            }
            const {data}=await axios.put(`/api/course/${slug}`,{
                ...values,image,
            });
            toast("Course Updated Successfully  ");
            router.push('/vlogger');
        } catch (error) {
        toast(error.response.data);
        }
    };

    const handleDrag = (e,index)=>{
        //console.log("on drag=>",index);
        e.dataTransfer.setData('itemIndex',index);
    };

    const handleDrop=async(e,index)=>{
        //console.log("on drop =>",index);
        const movingItemIndex= e.dataTransfer.getData("itemIndex");
        const targetItemIndex= index;
        let allLessons=values.lessons;

        let movingItem= allLessons[movingItemIndex]; //clicked or drag item to reorder
        allLessons.splice(movingItemIndex,1); //remove 1 item from the given index
        allLessons.splice(targetItemIndex,0,movingItem);//push item after target item index
        setValues({...values,lessons:[...allLessons] });

        //save the new lessons order in db
        const {data}=await axios.put(`/api/course/${slug}`,{
            ...values,image,
        });
        //console.log('lessons rearrange res=>>',data);
        toast('Lessons rearranged Successfully');
    };

    const handleDelete = async(index,lesson)=>{
        //console.log("delete lesson ==>>>", index,lesson);
        const answer= window.confirm("Are you sure you want to delete the lesson ?");
        if(!answer) return;
        
        let allLessons= values.lessons;
        const removed= allLessons.splice(index,1);
        setValues({...values,lessons:allLessons});
        //console.log(removed[0]._id);
        //send req to server
        const {data}= await axios.put(`/api/course/${slug}/${removed[0]._id}`);
    };

    //lesson update functions
    const handleVideo=async(e)=>{
        //console.log("handle Upload values.vlogger._id===>>",values.vlogger);
        //remove previous video
        if(current.video && current.video.Location){
            const res = await axios.post(`/api/course/remove-video/${values.vlogger}`, current.video);
            console.log("removed =>",res);
        };
        const file=e.target.files[0];
        setUploadVideoButtonText(file.name);
        setUploading(true);
        
        //send video as formdata
        const videoData=new FormData();
        videoData.append('video',file);
        videoData.append('courseId',values._id);

        //save progress bar and send video as form data to backend
        const {data}=await axios.post(`/api/course/video-upload/${values.vlogger}`,videoData ,{
            onUploadProgress:(e)=>setProgress(Math.round((100*e.loaded)/e.total)),
        });
        console.log(data);
        setCurrent({...current,video:data});
        setUploading(false);
    };

    const handleUpdateLesson =async(e)=>{
        //console.log("handle upadte lesson current id", current._id);
        
        e.preventDefault();

        const {data}=await axios.put(`/api/course/lesson/${slug}/${current._id}`,current);
        setVisible(false);
        setUploadVideoButtonText("Upload Video");
        
        //setCurrent(data); ///////////////////////
        //update UI
        if(data.ok){
            let arr=values.lessons;
            const index=arr.findIndex((el)=>el._id === current._id);
            arr[index]=current;
            setValues({...values,lessons:arr});
            toast("Lesson Updated..");

        }
    }

    return (
        <VloggerRoute>
        <h1 className="jumbotron text-center square">Update Course</h1>
        {/* {JSON.stringify(values)} */}
        <div>
            <CourseCreateForm 
            handleSubmit={handleSubmit} 
            handleImage={handleImage} 
            handleChange={handleChange}
            values={values}
            setValues={setValues}
            preview={preview}
            uploadButtonText={uploadButtonText}
            handleImageRemove={handleImageRemove}
            editPage={true}
            >
            </CourseCreateForm>
        </div>
        {/* <pre>{JSON.stringify(values,null,4)}</pre>
        <hr/>
        <pre>{JSON.stringify(image,null,4)}</pre> */}
        
        <hr />
        <div className='row pt-2 pb-4'>
            <div className='col lesson-list'>
                <h4>{values && values.lessons && values.lessons.length} Lessons</h4>
                <ul 
                    onDragOver={(e) => e.preventDefault()}
                    style={{ listStyle: 'none', padding: 0 }}>
                    {values && values.lessons && values.lessons.map((lesson, index) => (
                        <li 
                            key={index} 
                            className="lesson-item"
                            draggable
                            onDragStart={(e) => handleDrag(e, index)}
                            onDrop={(e) => handleDrop(e, index)}>
                            <div className="lesson-info" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                                <div style={{ display: 'flex', alignItems: 'center' }}
                                    onClick={()=>{
                                        setVisible(true);
                                        setCurrent(lesson);
                                    }}>
                                    <div style={{ marginRight: '10px', width: '30px', height: '30px', borderRadius: '50%', backgroundColor: '#1890ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                                        {index + 1}
                                    </div>
                                    <div>
                                        <h5 style={{ margin: 0 }}>{lesson.title}</h5>
                                    </div>
                                </div>
                                <DeleteOutlined onClick={() => handleDelete(index, lesson)} className="text-danger" />
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>

        <Modal
            title="Update Lesson" 
            centered 
            visible={visible} 
            onCancel={()=>setVisible(false)}
            footer={null}
        >
            <UpdateLessonForm 
                current={current}
                setCurrent={setCurrent}
                handleVideo={handleVideo}
                handleUpdateLesson={handleUpdateLesson}
                uploadVideoButtonText={uploadVideoButtonText}
                progress={progress}
                uploading={uploading}
            />
            {/* {/* <pre>{JSON.stringify(current,null,4)}</pre> */}
        </Modal>                

        </VloggerRoute>
    );
};

    module.exports = CourseEdit;
