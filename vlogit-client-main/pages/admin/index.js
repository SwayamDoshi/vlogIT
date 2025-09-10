const React = require('react');
const axios = require("axios");
const AdminRoute = require('../../components/routes/AdminRoute');
const {useState, useEffect}= require('react');
const {Avatar,Tooltip}= require('antd');
const Link=require('next/link');
const {CheckCircleOutlined,CloseCircleOutlined} = require('@ant-design/icons');


// ADMIN PAGE
// ADMIN PAGE
// 


const AdminIndex = () => {
  const [courses,setCourses]= useState([]);

  useEffect(()=>{
    loadCourses()
  },[]);

  const loadCourses=async()=>{
    const {data}=await axios.get("/api/courses");
    setCourses(data);
  };

  const myStyle ={marginTop:'-15px',fontSize:'15px'};

  return (
    <AdminRoute>
      <h1 className="jumbotron text-center square">Admin Dashboard - All Courses</h1>
      {/* <pre>{JSON.stringify(courses,null,4)}</pre> */}

      {courses && courses.map(course => (
        <div className='media pt-2' style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
          <Avatar size={100} src={course.image ? course.image.Location : '/course.png'} shape="square"/>
          <div className='media-body p-3' style={{ width: '100%' }}>
            <div className='row'>
              <div className='col' style={{ width: '80%' }}>
                <Link href={`/vlogger/course/view/${course.slug}`} className="pointer" style={{ textDecoration: 'none' }}>
                  <span className='mt-2 text-primary'><h5 className='pt-2'>{course.name}</h5></span>
                </Link>
                <p style={{ marginTop: '-10px' }}>{course.lessons.length} Lessons</p>
                <p style={{ marginTop: '-10px' }}>By {course.vlogger.name}</p>
                <p style={{ marginTop: '-10px' }}> {course.price} Rs</p>


                {/* {course.lessons.length < 2 ? (
                  <p style={myStyle} className="text-warning">At least 2 lessons are required to publish the course</p>
                ) : course.publish ? (
                  <p style={myStyle} className="text-success">Your course is Live in the marketplace</p>
                ) : (
                  <p style={myStyle} className="text-success">Your course is ready to be published</p>
                )} */}
              </div>
              <div className='col-md-3 mt-3' style={{ marginLeft: 'auto' }}>
                {course.publish ? (
                  <Tooltip title="Publish">
                    <CheckCircleOutlined className='h5 pointer text-success' />
                  </Tooltip>
                ) : (
                  <Tooltip title="Unpublished">
                    <CloseCircleOutlined className='h5 pointer text-warning' />
                  </Tooltip>
                )}
              </div>
            </div>
          </div>
        </div>

    ))}

    </AdminRoute>
  );
};

module.exports= AdminIndex;
