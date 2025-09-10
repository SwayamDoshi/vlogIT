const React = require('react');
const {useContext, useEffect } = require('react');
const {Context}= require('../../context');
const {SyncOutlined} =require('@ant-design/icons');
const axios = require('axios');

const StripeCallback = ()=>{
    const {state :{user},dispatch }= useContext(Context);

    useEffect(()=>{
        if(user){
            axios.post('/api/get-account-status',{user})
            .then(res=>{
                console.log("response from here  =>>>>  ",res);
                dispatch({
                    type:"LOGIN",
                    payload: res,
                });
                window.localStorage.setItem("user",JSON.stringify(res));
                window.location.href="/vlogger";
            })
            .catch(err=>{console.log(err)});
        };
    },[user]);  

    return (
        <SyncOutlined spin className='d-flex justify-content-center display=1 text-danger p-5' />
    )
};
module.exports=StripeCallback;