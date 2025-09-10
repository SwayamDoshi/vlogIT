    const React = require('react');
    const {useRouter}= require('next/router');
    const axios= require('axios')
    const {useState,useEffect,createElement}= require('react');
    const StudentRoute = require('../../../components/routes/StudentRoute');
    const {Button , Menu, Avatar}= require('antd');
    const {Item}= Menu;
    const { lazy, Suspense }= require('react');
    const ReactMarkdown = lazy(() => import('react-markdown'));
    const {
        PlayCircleOutlined,
        MenuFoldOutlined,
        MenuUnfoldOutlined,
        CheckCircleFilled,
        MinusCircleFilled}= require('@ant-design/icons');

    const SingleCourse=()=>{
        const router= useRouter();
        const {slug} = router.query;
        const [loading,setLoading]=useState(false);
        const [course,setCourse]= useState({ lessons:[] });
        const [clicked,setClicked]= useState(-1);
        const [collapsed,setCollapsed] = useState(false);
        const [completedLessons,setCompletedLessons]= useState([]);

        //force state update
        const [updateState,setUpdateState]= useState(false);
        
        useEffect(()=>{
            if(slug) loadCourse();
        },[slug]);

        useEffect(()=>{
            if(course) loadCompletedLessons();
        },[course]);

        const loadCompletedLessons = async()=>{
            const {data}= await axios.post(`/api/list-completed`,{courseId:course._id});
            console.log("completed lessons data",data);
            setCompletedLessons(data);
        }

        const loadCourse = async()=>{
            const {data}= await axios.get(`/api/user/course/${slug}`);
            setCourse(data);
        };

        const desc = () =>  <ReactMarkdown>{course.lessons[clicked].content}</ReactMarkdown>;

        const markCompleted = async()=>{
            // console.log("mark as completedddd");
            const {data}=await axios.post(`/api/mark-completed`,{
                courseId:course._id,
                lessonId:course.lessons[clicked]._id
            });
            console.log(data);
            setCompletedLessons([...completedLessons,course.lessons[clicked]._id]);
        };

        const markIncompleted= async()=>{
            try {
                const {data}= await axios.post(`/api/mark-incomplete`,{
                    courseId:course._id,
                    lessonId:course.lessons[clicked]._id,
                });
                console.log(data);
                const all = completedLessons;
                // console.log("All ==>>",all);
                const index= all.indexOf(course.lessons[clicked]._id) 
                if(index > -1) {
                    all.splice(index,1);
                    // console.log("All without remove ==>>",all);
                    setCompletedLessons(all);
                    setUpdateState(!updateState);
                }
            } catch (error) {
                console.log(error);   
            }
        };

        return(
            <StudentRoute>
                {/* <h4>{JSON.stringify(course,null,4)}</h4> */}
                <div style={{ display: 'flex', flexDirection: 'row', height: '100vh' }}>
                    {/* Menu Section */}
                    <div style={{ maxWidth: 320, marginRight: collapsed ? 0 : 20, transition: 'margin 0.3s' }}>
                        <Button
                            className='text-primary mt-1 btn-block mb-2'
                            onClick={() => setCollapsed(!collapsed)}
                        >
                            {createElement(collapsed ? MenuUnfoldOutlined : MenuFoldOutlined)}{" "}
                            {!collapsed && "Lessons"}
                        </Button>
                        <Menu
                            defaultSelectedKeys={[clicked]}
                            inlineCollapsed={collapsed}
                            style={{ height: '90vh', overflow: "hidden" }}
                        >
                            {course.lessons.map((lesson, index) => (
                                <Item
                                    onClick={() => setClicked(index)}
                                    key={index}
                                    icon={<Avatar>{index + 1}</Avatar>}
                                >
                                    {lesson.title.substring(0, 30)} 
                                    {completedLessons.includes(lesson._id) ? 
                                        (<CheckCircleFilled className='text-primary' style={{marginTop:"13px",float:"right",margin:"2px"}}/>):
                                        (<MinusCircleFilled className='text-danger' style={{marginTop:"13px",float:"right",margin:"2px"}}/>)}
                                </Item>
                            ))}
                            
                            {/* <div style={{float:"left",paddingTop:"50px"}}>
                                <Button
                                    className='text-primary mt-1 btn-block mb-2'
                                >
                                    {createElement(collapsed ? MenuUnfoldOutlined : MenuFoldOutlined)}{" "}
                                    {!collapsed && completedLessons.length == course.lessons.length ? "certificate" :"no"}
                                </Button>
                                
                            </div> */}
                        </Menu>
                    </div>

                    {/* Content Section */}
                    <div style={{ flex: 1 }}>
                        {clicked !== -1 ? (
                            <>
                                <div className='col alert alert-primary square'>
                                    <b>{course.lessons[clicked].title}</b>
                                    {completedLessons.includes(course.lessons[clicked]._id) ? 
                                        <span 
                                            className='pointer' 
                                            style={{float:"right"}} 
                                            onClick={markIncompleted}>
                                            Mark as Incompleted
                                        </span> :
                                        <span 
                                            className='pointer' 
                                            style={{float:"right"}} 
                                            onClick={markCompleted}>
                                            Mark as Completed
                                        </span>}

                                </div>
                                {course.lessons[clicked].video && course.lessons[clicked].video.Location && (
                                    <>
                                        <div className='wrapper'>
                                            <video
                                                className='player'
                                                src={course.lessons[clicked].video.Location}
                                                width="100%"
                                                height="100%"
                                                controls
                                                onEnded={()=>markCompleted()}
                                            >
                                            </video>
                                        </div>
                                        <Suspense fallback={<div>Loading...</div>}>
                                            {desc()} {/* Call the function */}
                                        </Suspense>
                                    </>
                                )}
                            </>
                        ) : (
                            <div className='d-flex justify-content-center p-5'>
                                <div className='text-center p-5'>
                                    <PlayCircleOutlined className='text-primary display-1 p-5'></PlayCircleOutlined>
                                    <p className='lead'>Click on the lessons to start learning</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </StudentRoute>
        )
    };

    module.exports=SingleCourse;