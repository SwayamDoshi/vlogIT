const React = require('react');

const ShowLessonForm =(
    current
)=>{
    return(
        <>
        {/* <pre>{JSON.stringify(current,null,4)}</pre> */}
        <div className='container pt-3'>
            <input
            type='text'
            className='form-control square'
            //onChange={(e) => setCurrent({ ...current, title: e.target.value })}
            value={current.current.title}
            autoFocus
            readOnly
            />

        <textarea
          className='form-control mt-3'
          col='7'
          rows='7'
          //onChange={(e) => setCurrent({ ...current, content: e.target.value })}
          value={current.current.content}
          readOnly
        />

        {current.current.video && current.current.video.Location && (
              <div className='pt-2 d-flex justify-content-center'>
                <video
                  width='410'
                  height='240'
                  controls
                  src={current.current.video.Location}
                >
                  Your browser does not support the video tag.
                </video>
              </div>
            )}

        </div>
        </>
    )
};

module.exports=ShowLessonForm;