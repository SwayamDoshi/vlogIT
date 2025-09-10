const axios = require("axios");
const VloggerRoute = require('../../../components/routes/VloggerRoute');
const { useState } = require('react');
const CourseCreateForm = require('../../../components/forms/CourseCreateForm');
const Resize = require("react-image-file-resizer");
const { toast } = require("react-toastify");
const { useRouter } = require("next/router");


const CourseCreate = () => {
  //state
  const[values,setValues]=useState({
    name:'',
    description:'',
    category:'',
    price:'499',
    uploading:false,
    paid:true,
    loading:false,
  });
  const [image,setImage]=useState({});
  const[preview,setPreview]=useState('');
  const[uploadButtonText,setUploadButtonText]=useState('Upload Image');
  const router= useRouter();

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
      const {data}=await axios.post('/api/course',{
        ...values,image,
      });
      toast("Great ! Now you can start adding lessons.. ");
      router.push('/vlogger');
    } catch (error) {
      toast(error.response.data);
    }
  };

  return (
    <VloggerRoute>
      <h1 className="jumbotron text-center square">Create Course</h1>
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
          >
        </CourseCreateForm>
      </div>
      {/* <pre>{JSON.stringify(values,null,4)}</pre>
      <hr/>
      <pre>{JSON.stringify(image,null,4)}</pre> */}
    </VloggerRoute>
  );
};

module.exports = CourseCreate;
