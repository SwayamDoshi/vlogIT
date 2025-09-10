const React = require("react");
const { useContext,useEffect, useState } = require("react");
const { Context } = require("../../context");
const UserRoute = require("../../components/routes/UserRoute");
const axios=require('axios');
const {Avatar} = require('antd');
const Link = require('next/link');
const {SyncOutlined,PlayCircleOutlined}= require('@ant-design/icons')

const UserIndex = ()=>{

    const {state :{user}}=useContext(Context);
    const [courses,setCourses]= useState([]);
    const [loading,setLoading]=useState(false)

    useEffect(()=>{
        loadCourses();
    },[]);

    const loadCourses =async()=>{
       try {
            setLoading(true);
            const {data}= await axios.get(`/api/user-courses`);
            setCourses(data);
            setLoading(false);
       } catch (error) {
            console.log(false);
            setLoading(false);
       }
    }

    return(
        <UserRoute>
            {loading && <SyncOutlined spin className="d-flex justify-content-center display-1 text-danger p-5" />}
            <h1 className="jumbotron text-center square">User Dashboard </h1>
            {/* <pre>{JSON.stringify(courses,null,4)}</pre> */}

            {courses && courses.map(course =>(
                <div key={course._id} className="media pt-2 pb-1" style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                    <Avatar 
                        size={100} 
                        shape="square" 
                        src={course.image ? course.image.Location : "/course.png"}    
                    />

                    <div className="media-body p-3"  style={{ width: '100%' }}>
                        <div className="row">
                            <div className="col" style={{ width: '80%' }}>
                                <Link href={`/user/course/${course.slug}`} className="pointer" style={{ textDecoration: 'none' }}>
                                    <h5 className="mt-2 text-primary">{course.name}</h5>
                                </Link>
                                <p style={{marginTop:'-10px'}}>{course.lessons.length} Lessons</p>
                                <p className="text-muted" style={{marginTop:'-15px',fontSize:'12px'}}>By {course.vlogger.name}</p>
                            </div>
                            <div className="col-md-3 mt-3 text-center " style={{ marginLeft: 'auto' }}>
                                <Link href={`/user/course/${course.slug}`} className="pointer">
                                    <PlayCircleOutlined className="h2 pointer text-primary"  />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
       </UserRoute>
    );
};
module.exports=UserIndex;