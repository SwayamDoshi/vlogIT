const React = require('react');
const {useState,useEffect}= require('react');
const {useRouter}= require('next/router');
const VloggerRoute = require('../../../../components/routes/VloggerRoute');
const axios= require('axios');
const {Avatar,Tooltip,Button,Modal}= require('antd');
const {EditOutlined,CheckOutlined, UploadOutlined, QuestionOutlined, CloseOutlined,UserSwitchOutlined}= require('@ant-design/icons');
const { lazy, Suspense }= require('react');
const ReactMarkdown = lazy(() => import('react-markdown'));
const AddLessonForm = require('../../../../components/forms/AddLessonForm');
const { toast } = require('react-toastify');
const ShowLessonForm= require('../../../../components/forms/ShowLessonForm');

// const {Item}= lazy(()=>import('antd/es/list/Item'))
//const Item = require('antd/es/list/Item').default;



const CourseView = ()=>{
    
    const [course,setCourse]=useState({});
    const [current,setCurrent]=useState({});

    //lessons
    const [visible,setVisible]=useState(false);
    const [lessonvisible,setLessonVisible]=useState(false);
    const [values,setValues]=useState({
        title:"",
        content:"",
        video:{},
    });
    const [uploading,setUploading]=useState(false);
    const [uploadButtonText,setUploadButtonText]=useState("Upload Video");
    const [progress,setProgress]=useState(0);

    //student count 
    const [students,setStudents]= useState(0);

    //functions for add lessons
    const handleAddLesson = async(e) =>{
        e.preventDefault();
        //console.log(values);
        try {
            if (!values.title || !values.content || !values.video || !values.video.Location) {
                // You can display an error message or handle the validation failure as needed
                toast('All fields are required.');
                return;
            }
            const {data}= axios.post(`/api/course/lesson/${slug}/${course.vlogger}`,values);
            setValues({...values,title:"",content:"",video:{}});
            setVisible(false);
            setUploadButtonText('Upload video');
            setCourse(data);
            toast("Lesson Added");
            router.push(`/vlogger`);
        } catch (error) {
            toast("Lesson Added Failed ");
            console.log(error);
        }
    };


    const handleVideo = async(e)=>{
        // console.log(course.vlogger);
        // return;
        e.preventDefault();
        try {
            const file=e.target.files[0];
            setUploadButtonText(file.name);
            setUploading(true)
            const videoData = new FormData();
            videoData.append('video',file);
            //sace progress bar and send video as form data to backend
            const {data}= await axios.post(`/api/course/video-upload/${course.vlogger}`,videoData,{
                onUploadProgress:(e)=>{
                    setProgress(Math.round((100 * e.loaded) / e.total))
                }
            });

            //once res is received 
            console.log(data);
            setValues({...values,video:data});
            setUploading(false);

        } catch (error) {
            console.log(error);
            toast("Video Upload Failed");
            setUploading(false);
        }

    };

    const router=useRouter();
    const { slug }= router.query;
    
    const loadCourse = async()=>{
        const {data}= await axios.get(`/api/course/${slug}`)
        setCourse(data);
    }
    
    useEffect(()=>{
        loadCourse()
    },[slug]);

    useEffect(()=>{
        course && studentCount();
    },[course]);

    const studentCount= async()=>{
        const {data}= await axios.post(`/api/vlogger/student-count`,{
            courseId:course._id,
        });
        console.log("Student count =>>",data);
        setStudents(data.length);
    }

    const handleVideoRemove=async()=>{
        //console.log("IN the handle video remove function...")
        try {
            setUploading(true);
            const {data}= await axios.post(`/api/course/remove-video/${course.vlogger}`,values.video);
            console.log(data);
            setValues({...values,video:{} });
            setProgress(0);
            setUploading(false);
            setUploadButtonText("Upload another video");
            } 
            catch (error) {
            console.log(error);
            setUploading(false);
            toast("Video deletion failed , Try again later");
        }
    };

    const handleUnpublish=async(e,courseid)=>{
        try {
            let answer= window.confirm("Once you Unpublish your course, it will not be live in the marketplace for users to Enroll");
            if(!answer) return;
            const {data}=await axios.put(`/api/course/unpublish/${courseid}`);
            setCourse(data);
            //console.log(courseid);
            toast("Course is Unpublished !!!");
        } catch (error) {
            toast("Sorry , Unable to Unpublish Try again later.. ");
        }
    };

    const handlePublish=async(e,courseid)=>{
       try {
        let answer= window.confirm("Once you publish your course, it will be live in the marketplace for users to Enroll")
        //console.log(courseid);
        if(!answer) return
        const {data}=await axios.put(`/api/course/publish/${courseid}`);
        setCourse(data);
        toast("Course is Published !!!");
       } catch (error) {
        toast("Sorry , Unable to Publish Try again later.. ");
       }
    };

    
    const desc = () =>  <ReactMarkdown>{course.description}</ReactMarkdown>;

    return(
        <VloggerRoute>
         {/* <pre>{JSON.stringify(values,null,4)}</pre> */}
            <div className='container-fluid pt-3'>
                {course && (
                    <div className='container-fluid pt-1'>
                    <div className='media' style={{ display: 'flex', alignItems: 'center' }}>
                        <Avatar size={100} src={course.image ? course.image.Location : '/course.png'} shape="square" />
                        <div className='media-body p-2' style={{ width: '100%' }}>
                        <div className='row'>
                            <div className='col'>
                            <h5 className='mt-2 text-primary'>{course.name}</h5>
                            <p style={{ marginTop: '-10px' }}>{course.lessons && course.lessons.length} Lessons</p>
                            <p style={{ marginTop: '-15px', fontSize: '15px' }}>{course.category}</p>
                            <p style={{ marginTop: '-15px', fontSize: '15px' }}>{course.price} Rs</p>
                            </div>
                            <div className='ms-auto'>
                            <Tooltip title={`${students} Users Enrolled`}>
                                <UserSwitchOutlined className="h5 pointer text-info me-4" />
                                {/* me-4 adds margin to the right */}
                            </Tooltip>
                            {/* ms-auto is equivalent to ml-auto in Bootstrap 5 */}
                            <Tooltip title="Edit">
                                <EditOutlined onClick={()=> router.push(`/vlogger/course/edit/${slug}`)} className="h5 pointer text-warning me-4" />
                                {/* me-4 adds margin to the right */}
                            </Tooltip>

                            {course.lessons && course.lessons.length < 2 ? <Tooltip title="Minimum 2 lessons required to publish">
                                <QuestionOutlined className='h5 pointer text-danger' />
                            </Tooltip>: (
                                course.publish ? <Tooltip title="Unpublish"> 
                                    <CloseOutlined  
                                        onClick={(e)=> handleUnpublish(e,course._id)}
                                        className='h5 pointer text-danger'/>
                                </Tooltip> : (
                                    <Tooltip title="Publish">
                                        <CheckOutlined  
                                            onClick={(e)=> handlePublish(e,course._id)}
                                            className='h5 pointer text-success'/>
                                    </Tooltip>
                                )
                            )}
                            
                            </div>
                        </div>
                        </div>
                    </div>
                    <div className='row'>
                        <div className='col'>
                        <Suspense fallback={<div>Loading...</div>}>
                            {desc()} {/* Call the function */}
                        </Suspense>
                        </div>
                    </div>

                    <div className='row'>
                        <Button 
                            onClick={() => setVisible(true)}
                            className="col-md-6 offset-md-3  text-center"
                            type='primary'
                            shape='round'
                            icon={<UploadOutlined />}
                            size='large'
                        >
                            Add Lessons 
                        </Button>
                    </div>
                    <br />
                    <Modal 
                        title="+ Add lesson" 
                        centered 
                        visible={visible}
                        onCancel={()=> setVisible(false)}
                        footer={null}
                    >
                        <AddLessonForm 
                            values={values}
                            setValues={setValues}
                            handleAddLesson={handleAddLesson}
                            uploading={uploading}
                            uploadButtonText={uploadButtonText}
                            handleVideo={handleVideo}
                            progress={progress}
                            handleVideoRemove={handleVideoRemove}
                        />
                    </Modal>
                    <div className='row pb-5'>
                    <div className='col lesson-list'>
                        <h4>{course && course.lessons && course.lessons.length} Lessons</h4>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {course &&
                                course.lessons &&
                                course.lessons.map((lesson, index) => (
                                    <li key={index} 
                                        onClick={()=>{
                                            setLessonVisible(true);
                                            setCurrent(lesson);
                                        }}
                                        style={{ marginBottom: '10px', display: 'flex', alignItems: 'center' }}>
                                        <div 
                                            style={{ marginRight: '10px', width: '30px', height: '30px', borderRadius: '10%', backgroundColor: '#1890ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}
                                           >
                                            {index + 1}
                                        </div>
                                        <div>
                                            <h5 style={{ margin: 0 }}>{lesson.title}</h5>
                                        </div>
                                    </li>
                                ))}
                        </ul>
                    </div>
                </div>
                <Modal
                    title="Lesson" 
                    centered 
                    visible={lessonvisible} 
                    onCancel={()=>setLessonVisible(false)}
                    footer={null}
                >
                    <ShowLessonForm 
                        current={current}
                    />
                      {/* <pre>{JSON.stringify(current,null,4)}</pre>  */}
                </Modal>

                </div>
                )}
                </div>
        </VloggerRoute>
    )
};  

module.exports=CourseView;