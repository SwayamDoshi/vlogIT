const SingleCourse= require('../../pages/course/[slug]');
const {Badge,Modal,Button}= require('antd');
const React=require('react');
const axios = require('axios');
const {useState,useEffect}= require('react');
const {useRouter}= require('next/router');
const {currencyFormatter} = require('../../utils/helpers');
const { LoadingOutlined, SafetyOutlined } = require('@ant-design/icons');

const SingleCourseJumbotron = (
    {courses,setPreview,preview,setShowModal,showModal,loading,user,
        handleFreeEnrollment,handlePaidEnrollment,setLoading,enrolled,setEnrolled}
    )=>{

    const {name,description,vlogger,updatedAt,lessons,image,price,paid,category}=courses; 
    
    return (
        <div className='jumbotron bg-primary square' style={{padding:'20px'}}>
                    <div className='row'>
                        <div className='col-md-8'>
                            <h1 className='text-light font-weight-bold'>{name}</h1>
                            <p className='lead'>{description && description}...</p>
                            <Badge count={category} style={{backgroundColor:"#03a9f4"}} className="pb-4 mr-2" />
                            <p>Last Updated {new Date(updatedAt).toLocaleDateString()}</p>
                            <h4 className='text-light'>{
                                paid ? currencyFormatter({
                                    amount:price,
                                    currency:'inr'
                                }) :"Free"
                            }</h4>
                        </div>
                        <div className='col-md-4'>
                            {lessons && lessons[0].video && lessons[0].video.Location ? 
                            <div onClick={()=>{
                                setPreview(lessons[0].video.Location);
                                setShowModal(!showModal);
                                }}>
                                <video
                                    className='react-player-div' 
                                    src={lessons[0].video.Location}
                                    width="100%"
                                    height="225px"
                                >
                                </video>
                            </div> :(
                                <>
                                    {image && image.Location ?
                                        <img src={image.Location} alt={name} className="img img-fluid" />
                                        : (<></>)
                                    }
                                    
                                </>
                            )}
                            {loading ? (
                                <div className='d-flex justify-content-center'>
                                    <LoadingOutlined className='h1 text-danger'></LoadingOutlined>
                                </div>
                            ):(
                                <Button 
                                    className='mb-3 mt-3' 
                                    type='primary'
                                    block
                                    shape='round'
                                    icon={<SafetyOutlined />} 
                                    size="large" 
                                    disabled={loading}
                                    onClick={paid ? handlePaidEnrollment : handleFreeEnrollment}
                                >
                                    {user ? enrolled.status ? "Go to Course": "Enroll" :"Login To Enroll "}
                                </Button>
                            )}
                        </div>                        
                    </div>
                </div>  
    )
};

module.exports= SingleCourseJumbotron;