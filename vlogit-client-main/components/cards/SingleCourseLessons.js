const {List,Avatar}= require('antd');
const {Item}= List;

const SingleCourseLessons =({
    lessons,setPreview,showModal,setShowModal
})=>{
    return(
        <>
            <div className="container">
                <div className="row">
                    <div className="col lesson-list">
                        {lessons && <h4>{lessons.length} Lessons</h4>}
                        <hr />
                        <List 
                            itemLayout='horizontal'
                            dataSource={lessons}
                            renderItem={(item,index)=>(
                                <Item>
                                    <Item.Meta 
                                        avatar={<Avatar>{index + 1}</Avatar>} 
                                        title={item.title} />
                                    {item && item.video!==null && item.free_preview && (
                                        <span className='text-primary pointer' 
                                            onClick={()=>{setPreview(item.video.Location)
                                            setShowModal(!showModal)
                                            }}>
                                        Preview</span>
                                    )} 
                                    
                                </Item>
                            )}
                        />
                        {/* <h4 className='pt-5'>Give the FeedBack for the course</h4>
                        <textarea width="100%" height="100%"></textarea> */}
                    </div>
                </div>
            </div>

            
        </>
    )
};

module.exports=SingleCourseLessons;