const React = require("react");
const {useEffect,useState} = require('react');
const axios =require('axios');
// const { useRouter } = require('next/router');
const { SyncOutlined } = require('@ant-design/icons');
const AdminNav = require("../nav/AdminNav");


const AdminRoute = ({children})=>{
    const[ok,setOk] = useState(false);

    // const router=useRouter();

    // useEffect(()=>{
    //     fetchvlogger();
    // },[])

    // const fetchvlogger = async ()=>{
    //     try{
    //         const { data }=await axios.get('/api/current-vlogger');
    //         console.log("vlogger route data ======>>>>>> ",data);
    //         if(data.ok) setOk(true);
    //     }
    //     catch(err){
    //         console.log(err);
    //         setOk(false);
    //         router.push('/');
    //     }
    // };

    return (
    <>
      {ok ? (
        <SyncOutlined
          spin
          className="d-flex justify-content-center display-1 text-primary p-5"
        />
      ) : (
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-2">
              <AdminNav />
            </div>
            <div className="col-md-10">{children}</div>
          </div>
        </div>
      )}
    </>
  );   
};

module.exports=AdminRoute;
