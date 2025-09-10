const React = require('react');
const {useState,useEffect,useContext}= require('react');
const {Context}= require('../../context');
const VloggerRoute= require('../../components/routes/VloggerRoute');
const axios = require('axios');
const {DollarCircleFilled,SettingOutlined,LoadingOutlined, SyncOutlined}= require('@ant-design/icons');
const { stripeCurrencyFormatter }=require('../../utils/helpers');
// const { handleClientScriptLoad } = require('next/script');

const VloggerRevenue = ()=>{
    const [balance,setBalance]= useState({pending:[]});
    const [loading,setLoading]=useState(false);

    useEffect(()=>{
        sendBalanceRequest();
    },[]);

    const sendBalanceRequest=async()=>{
        const {data}=await axios.get('/api/vlogger/balance');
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
        <VloggerRoute>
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
                        {/* {JSON.stringify(balance,null,4)} */}
                        <h4>Pending Balance
                        {
                            balance.pending && balance.pending.map((bp,i)=>(
                                <span key={i} style={{float:"right"}}>
                                    {stripeCurrencyFormatter(bp)}
                                </span>
                            ))
                        }</h4>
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
        </VloggerRoute>
    );
};

module.exports= VloggerRevenue;