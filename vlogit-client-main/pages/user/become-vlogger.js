const React = require('react');
const {useContext,useState} = require('react');
const {Context}= require('../../context');
const {Button} = require('antd');
const {SettingOutlined,UserSwitchOutlined,LoadingOutlined}=require('@ant-design/icons');
const {toast}= require('react-toastify');
const UserRoute =require('../../components/routes/UserRoute');

const axios = require('axios');

const BecomeVlogger =()=>{

    const [loading,setLoading]=useState(false);
    const {state:{user}}=useContext(Context);

    const becomeInstructor=()=>{
        //console.log("becomeInstructor");
        setLoading(true);
        axios.post('/api/make-vlogger',{user})
        .then((res)=>{
            console.log(res);
            window.location.href = res.data;
        })
        .catch((err)=>{
            console.log(err.response.status);
            toast("Stripe onboarding fail! Try again");
            setLoading(false);
        })

    }
    
    return (
        <>
            <h1 className='jumbotron text-center square'>Become Vlogger</h1>
            <div className='container'>
                <div className='row'>
                    <div className='col-md-6 offset-md-3 text-center'>
                        <div className='pt-4'>
                            <UserSwitchOutlined className="display-1 pb-3"/>
                            <br/>
                            <h2>Setup payout to publish courses on VlogIT</h2>
                            <p className='lead text-warning'>VlogIT parterns with stripe to 
                            transfer money to your bank account</p>

                            <Button 
                                className='mb-3' 
                                type="primary"
                                block 
                                shape='round' 
                                icon={loading ? <LoadingOutlined />:<SettingOutlined />}
                                size="large"
                                onClick={becomeInstructor}
                                disabled={user && user.data.role && user.data.role.includes('Vlogger') || loading}

                            >
                                {loading ?"Processing.. ":"Payout Setup"}
                            </Button>

                            <p className='lead'>You will be redirected to stripe to complete 
                            onboarding process.</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );

};

module.exports=BecomeVlogger;