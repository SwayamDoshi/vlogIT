const React=require('react');
const {Modal} =require('antd');

const PreviewModal =({
    showModal,setShowModal,preview
})=>{
    return(
        <>
            <Modal
                title="Course Preview"
                visible={showModal}
                onCancel={()=>setShowModal(!showModal)}
                width={720}
                footer={null}
            >
                <div className='wrapper'>
                    <video 
                        src={preview}
                        autoPlay
                        controls
                        width="100%"
                        height="100%"

                    />
                </div>
            </Modal>
        </>
    )
};

module.exports=PreviewModal;