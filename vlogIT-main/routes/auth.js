const express = require('express');

const router = express.Router();
//middleware
const {requireSignin} = require('../middlewares');

//controllers folder have the router functon in the auth.js of controllers folder
const { register,login,logout,currentUser,forgotPassword,resetPassword,allUsers } =  require(`../controllers/auth`);


router.post('/register',register);
router.post('/login',login);
router.get('/logout',logout);
router.get('/current-user',requireSignin,currentUser);
//router.post('/send-email',sendTestEmail);
router.post('/forget-password',forgotPassword);
router.post('/reset-password',resetPassword);

router.get('/all-users',requireSignin,allUsers);

module.exports =router;
