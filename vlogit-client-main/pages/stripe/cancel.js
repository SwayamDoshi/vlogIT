const React =require('react');
const {CloudSyncOutlined}= require('@ant-design/icons');
const UserRoute= require('../../components/routes/UserRoute');

const StripeCancel =()=>{
    return(
        <UserRoute showNav={false}>
            <div className='row text-center'>
                <div className='col -md-9'>
                    <CloudSyncOutlined className='display-1 text-danger p-5' />
                    <p className='lead'>Payment failed. Try again</p>
                </div>
                <div className='col-md-3'></div>
            </div>
        </UserRoute>
    );
};

module.exports=StripeCancel;