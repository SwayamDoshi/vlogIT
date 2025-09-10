const React = require("react");
const {useEffect,useState} = require('react');
const axios =require('axios');
// Using require for Next.js router
const { useRouter } = require('next/router');
// Using require for Ant Design SyncOutlined
const { SyncOutlined } = require('@ant-design/icons');
const UserNav = require("../nav/UserNav");


const UserRoute = ({children,showNav=true})=>{
    const[ok,setOk] = useState(false);

    const router=useRouter();

    useEffect(()=>{
        fetchuser();
    },[])
    const fetchuser = async ()=>{
        try{
            const { data }=await axios.get('/api/current-user');
            //console.log(data);
            if(data.ok) setOk(true);
        }
        catch(err){
            console.log(err);
            setOk(false);
            router.push('/login');
        }
    };

    return (
    <>
      {!ok ? (
        <SyncOutlined
          spin
          className="d-flex justify-content-center display-1 text-primary p-5"
        />
      ) : (
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-2">
              {showNav && <UserNav />}
            </div>
            <div className="col-md-10">{children}</div>
          </div>
        </div>
      )}
    </>
  );   
};

module.exports=UserRoute;
