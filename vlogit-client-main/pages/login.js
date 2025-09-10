const React = require("react");
const { useState, useContext, useEffect } = require("react");
const axios = require("axios");
const { toast } = require("react-toastify");
const { SyncOutlined } = require("@ant-design/icons");
const Link = require("next/link");
const { Context } = require("../context");
const { useRouter } = require("next/router");


const Login = () =>{

    const [email,setemail] = useState("");
    const [password,setpassword] = useState("");
    const [loading,setLoading] =useState(false);

    //state
    const { state,dispatch } = useContext(Context);
    const {user}= state;
    console.log("State ",state);

    //router
    const router= useRouter();
    
    useEffect(()=>{
        if(user !== null){
            router.push("/")
        }
    },[user]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        // console.table({ name, email, password });
        try {
          setLoading(true);
          const data  = await axios.post(`/api/login`, {
            email,
            password,
          });
          // console.log("LOGIN RESPONSE", data);
          dispatch({
            type: "LOGIN",
            payload: data,
          });
          // save in local storage
          window.localStorage.setItem("user", JSON.stringify(data));
          // redirect
          router.push("/user");
          // setLoading(false);
        } catch (err) {
            console.log(err);
            toast(err.response.data);
            setLoading(false);
        }
      };

    return (
        <>
            <h1 className="jumbotron text-center bg-primary sqaure">Login</h1>
            <div className="container col-md-4 offset-md-4 pb-5">
                <form onSubmit={handleSubmit}>
                    <input type="email" className="form-control mb-4 p-4" value={email} onChange={e=>setemail(e.target.value)}
                        placeholder="Enter Email" required/>
                    <input type="password" className="form-control mb-4 p-4" value={password} onChange={e=>setpassword(e.target.value)}
                        placeholder="Enter Password" required/>
                    <button type="submit" className="btn btn-block btn-primary"
                    disabled={!email || !password || loading}>
                        {loading ? <SyncOutlined spin />: "Submit"}
                    </button>
                </form>
                <p className="text-center p-3">
                    Not yet Registered ?
                    <Link href="/register"> Register</Link>
                </p>
                
                <p className="text-center">
                    <Link href="/forget-password" className="text-danger">Forget Password </Link>
                </p>
                

            </div>
        </>
    );
};
module.exports=Login;