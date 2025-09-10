const React = require("react");
const { useEffect, useState, useContext } = require("react");
const axios = require("axios");
const { toast } = require("react-toastify");
const { SyncOutlined } = require("@ant-design/icons");
const Link = require("next/link");
const { Context } = require("../context");
const { useRouter } = require("next/router");
const user = require("../../server/models/user");


const Register = () =>{

    const [name,setname] = useState("");  
    const [email,setemail] = useState("");
    const [password,setpassword] = useState("");
    const [loading,setLoading] =useState(false);
    const {state :{user},}=useContext(Context);

    const router=useRouter();
    
    useEffect(()=>{
        if(user!==null) router.push("/");
    },[user]);
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        // console.table({ name, email, password });
        try {
            setLoading(true);
            const { data } = await axios.post(`/api/register`, {
                name,
                email,
                password,
            });
            // console.log("REGISTER RESPONSE", data);
            toast("Registration successful. Please login.");
            setname("");
            setemail("");
            setpassword("");
            setLoading(false);
            router.push("/login");
        }catch(err) {
            //
            if (err.response && err.response.data) {
                toast(err.response.data);
                // If there's a response from the server with a data property, show the error message
            } else {
                // Otherwise, show a generic error message
                //toast("An error occurred. Please try again later.");
            }
            setLoading(false);
        }
      };

    return (
        <>
            <h1 className="jumbotron text-center bg-primary sqaure">Register</h1>
            <div className="container col-md-4 offset-md-4 pb-5">
                <form onSubmit={handleSubmit}>
                    <input type="text" className="form-control mb-4 p-4" value={name} onChange={e=>setname(e.target.value)}
                        placeholder ="Enter Name" required/>
                    <input type="email" className="form-control mb-4 p-4" value={email} onChange={e=>setemail(e.target.value)}
                        placeholder="Enter Email" required/>
                    <input type="password" className="form-control mb-4 p-4" value={password} onChange={e=>setpassword(e.target.value)}
                        placeholder="Enter Password" required/>
                    <button type="submit" className="btn btn-block btn-primary"
                    disabled={!name || !email || !password || loading}>
                        {loading ? <SyncOutlined spin />: "Submit"}
                    </button>
                </form>
                <p className="text-center p-3">
                    Already Registered ?
                    <Link href="/login"> Login</Link>
                </p>
            </div>
        </>
    );
};

module.exports=Register;