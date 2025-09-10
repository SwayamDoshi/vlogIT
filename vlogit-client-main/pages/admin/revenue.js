    const React = require('react');
    const {useState,useEffect,useContext}= require('react');
    const {Context}= require('../../context');
    const AdminRoute= require('../../components/routes/AdminRoute');
    const axios = require('axios');
    const {DollarCircleFilled,SettingOutlined,LoadingOutlined, SyncOutlined}= require('@ant-design/icons');
    
    //revenue admin pageee


    const AdminRevenue = ()=>{
        const [balance,setBalance]= useState("");
        const [loading,setLoading]=useState(false);

        useEffect(()=>{
            sendBalanceRequest();
        },[]);  

        const sendBalanceRequest=async()=>{
            const {data}=await axios.get('/api/admin-balance');
            setBalance(data);
            console.log("balance =>>",data);
        };

        const handlePayoutSettings = async()=>{
        try {
                setLoading(true);
                // const {data}= await axios.get('/api/vlogger/payout-settings');
                window.location.href= 'https://dashboard.stripe.com/test/dashboard';
            
        } catch (error) {
                console.log(error);
                setLoading(false);
                alert('Unable to access payout settings, Try later');
        }
        };

        return (
            <AdminRoute>
                {/* {JSON.stringify(balance,null,4)} */}
                <div className='container'>
                    <div className='row pt-2'>
                        <div className='col-md-8 offset-md-2 bg-light p-5'>
                            <h2>
                                Revenue Report <span style={{float:"right"}}>₹</span>
                            </h2>
                            <small>
                                You get paid directly from stripe to your bank account every 48 hours
                            </small>
                            <hr />
                            <h4>Pending Balance
                                <span style={{float:"right"}}>
                                ₹ {balance.adminBalance}
                                </span>
                            </h4>
                            <small>For last 48 hours</small>
                            <hr />
                            <h4>
                                Payouts {"  "} 
                                {!loading ? <SettingOutlined 
                                    style={{float:"right"}} 
                                    onClick={handlePayoutSettings} 
                                /> : <SyncOutlined style={{float:"right" , cursor:"pointer"}}/> }
                            </h4>
                            <small>Update your stripe account details or view previous payouts</small>
                        </div>
                    </div>
                </div>
            </AdminRoute>
        );
    };

    module.exports= AdminRevenue;