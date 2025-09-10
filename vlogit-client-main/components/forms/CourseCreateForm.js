const React= require('react');
const { Select,Button,Avatar,Badge} =require('antd');

const { Option } = Select;

const courseCreateForm =({
    handleSubmit,handleImage,
    handleChange,values,
    setValues,preview,uploadButtonText,
    handleImageRemove,editPage=false,
})=>{

    const children =[];
    for(let i=99; i<=999 ;i++){
        children.push(<Option key={i}> &#8377; {i}</Option>)
    }

    return(
        <>
          {values && (<form onSubmit={handleSubmit}>
          <div className="form-group pb-3">
            <input 
              type="text" 
              name="name" 
              className="form-control" 
              placeholder="Name of Course" 
              value={values.name}
              onChange={handleChange} 
              required
              />
          </div>
    
          <div className="form-group pb-3">
            <textarea
              name="description" 
              cols="7"
              rows="7"
              className="form-control" 
              placeholder="Description of the course" 
              value={values.description}
              onChange={handleChange} 
              required/>
          </div>
    
          <div className="form-row pb-3">
            <div className="col">
              <div className="form-group">
                <Select 
                  style={{width:"100%"}}
                  size="large"
                  value={values.paid}
                  onChange={v=> setValues({ ...values, paid: v,price:0})}>
                  <Option value={true}> Paid </Option>
                  <Option value={false}> Free </Option>
                </Select>
              </div>
            </div>
            {values.paid && (
                <div className='form-group pt-3'>
                    <Select 
                        defaultValue="&#8377; 499"
                        style={{width:"100%"}}
                        onChange={v=>setValues({ ...values,price:v})}
                        tokenSeparators={[,]}
                        size="large"
                    >
                    {children}
                    </Select>
                </div> 
            )}
          </div>

          <div className="form-group pb-3">
            <Select 
                style={{width:"100%"}}
                size="large"
                value={values.category}
                onChange={v=> setValues({ ...values, category: v})}
                required
                >
                <Option selected disabled>Select your category</Option>
                <Option value='travel'>Travel Vlogging</Option>
                <Option value="food"> Food Vlogging </Option>
                <Option value="lifestyle"> LifeStyle Vlogging </Option>
                <Option value="tech"> Tech Vlogging </Option>
                <Option value="Educational Vlogging"> Educational Vlogging </Option>
                <Option value="Fitness Vlogging"> Fitness Vlogging </Option>
                <Option value="comedy"> Comedy Vlogging</Option>
                <Option value="beauty"> Beauty and Fashion Vlogging</Option>
                <Option value="motivational">Motivational Vlogging</Option>
                <Option value="gaming"> Gaming Vlogging </Option>
                <Option value="currentAffairs"> News and Current Affairs Vlogging</Option>
            </Select>
          </div>
    
          <div className="form-row pb-3"> 
            <div className="col">
              <div className="form-group">
                <label className="btn btn-outline-secondary btn-block text-left">
                  {uploadButtonText}
                  <input 
                    type="file"
                    name="image"
                    onChange={handleImage}
                    accept="image/*" 
                    hidden required/>
                </label>
              </div>
            </div>

            {preview && (
                   <Badge count="X" onClick={handleImageRemove} className="pointer"> 
                   <Avatar width={200} src={preview}/></Badge>
            )}

            {editPage && values.image && <Avatar width={200} src={values.image.Location}/>}
          </div>

          <div className="row">
            <div className="col">
              <Button onClick={handleSubmit} disabled={values.loading || values.uploading}
              className="btn btn-primary" 
              loading={values.loading}
              type="primary"
              size="large"
              shape="round"
              >
                {values.loading ? " Saving..":" Save & Continue "}
              </Button>
            </div>
          </div>
        </form>)}
        </>
    );
}

module.exports= courseCreateForm;