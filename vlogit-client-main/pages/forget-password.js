const React = require("react");
const {useState,useContext,useEffect} = require('react');
const axios= require('axios');
const {toast} = require('react-toastify')
const {SyncOutlined} = require('@ant-design/icons');
const Link = require("next/link");
const {Context} = require('../context');
const {useRouter}= require('next/router');

const ForgotPassword = ()=>{
    //state
    const [email,setemail]=useState('');
    const [success,setsuccess]=useState(false);
    const [code,setcode]=useState('');
    const [newPassword,setNewPassword]=useState('');
    const [loading,setLoading]=useState(false);

    //context
    const {state :{user}}=useContext(Context);

    //router
    const router= useRouter();

    //useEffect to redirect if user is logged in
    useEffect(()=>{
        if(user!==null) router.push('/');
    },[user]);

    const handleSubmit= async(e)=>{
        e.preventDefault();
        setLoading(true);
        try {
            const {data}=await axios.post('/api/forget-password',{email});
            setsuccess(true);
            toast("Check your email for the secret code");
            setLoading(false);
        } catch (error) {
            setLoading(false);
            toast(error.response.data);
        }
    };

    const handleResetPassword = async (e)=>{
        e.preventDefault();
        // console.log(  email,
        //     code,
        //     newPassword);
        //     return;
        try {
            setLoading(true);
            const {data}=await axios.post('api/reset-password',{
                email,
                code,
                newPassword,
            });
            setemail('');
            setcode('');
            setNewPassword('');
            setLoading(false);
            toast('Great! Now you can login with your new password')
        } catch (error) {
            setLoading(false);
            console.log(error);
        }
    };

    return(
        <>
            <h1 className="jumbotron text-center bg-primary square">Forgot Password</h1>
            <div className="container col-md-4 offset-md-4 pb-5">
                <form onSubmit={success? handleResetPassword : handleSubmit}>
                    <input type="email" 
                        className="form-control mb-4 p-4" 
                        value={email} 
                        onChange={e=>setemail(e.target.value)}
                        placeholder="Enter email" required />

                    {success && <>
                        <input type="text" 
                        className="form-control mb-4 p-4" 
                        value={code} 
                        onChange={e=>setcode(e.target.value)}
                        placeholder="Enter Secret Code send to your Email" required />

                        <input type="password" 
                        className="form-control mb-4 p-4" 
                        value={newPassword} 
                        onChange={e=>setNewPassword(e.target.value)}
                        placeholder="Enter New Password" required />
                    </>}

                    <button type="submit" className="btn btn-primary btn-block p-2" disabled={loading || !email}>
                        {loading ? <SyncOutlined spin/>:"Submit"}
                    </button>
                </form>
            </div>
        </>
    )
};

module.exports=ForgotPassword;