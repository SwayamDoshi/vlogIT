const User =require('../models/user');
const { hashPassword, comparePassword } = require('../utils/auth');
const { nanoid }= require('nanoid');
//import nanoid from 'nanoid';
const jwt = require('jsonwebtoken');
const AWS= require('aws-sdk');
const awsConfig={
    accessKeyId:process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey:process.env.AWS_SECRET_ACCESS_KEY,
    region:process.env.AWS_REGION,
    apiVersion:process.env.AWS_API_VERSION,
};

const SES = new AWS.SES(awsConfig); 

const register = async (req,res)=>{
   try{
        console.log(req.body);
        const { name,email,password }=req.body;
        //validations 
        if(!name) return res.status(400).send('Name is required');
        if(!password || password.length < 6) return res.status(400).send('Password is required and should be 6 characters long');
        let userExit = await User.findOne({ email }).exec();
        if(userExit) return res.status(400).send('Email already exists , Enter another email id');

        //hash password
        const hashedpassword = await hashPassword(password);
        
        const user = await new User({
            name,
            email,
            password :hashedpassword,
        }).save();

        console.log('Saved user',user);

        return res.json({ok :true});
    }   
    catch(err){
        console.log(err);
        return res.status(400).send("Error, Try again");
    }
}

const login = async (req, res) => {
    try {
        // console.log(req.body);
        const { email, password } = req.body;
        // check if our db has user with that email
        const user = await User.findOne({ email }).exec();
        if (!user) return res.status(400).send("No user found");
        // check password
        const match = await comparePassword(password, user.password);
        if (!match) return res.status(400).send("Wrong password");
    
        // create signed jwt
        const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET, {
            expiresIn: "7d",
        });
        // return user and token to client, exclude hashed password
        user.password = undefined;
        // send token in cookie
        res.cookie("token", token, {
            httpOnly: true,
            // secure: true, // only works on https
        });
        // send user as json response
        res.json(user);
    } catch (err) {
      console.log(err);
      return res.status(400).send("Error. Try again.");
    }
  };

const logout = async (req,res)=>{
    try{
        res.clearCookie('token');
        return res.json({message :"Signout Success"});
    }   
    catch(err){
        console.log(err);
    }
}

const currentUser = async (req,res)=>{
    try{
        const user = await User.findById(req.auth._id).select('-password').exec();
        //console.log('Current user ',user);
        return res.json({ok:true});
    }
    catch(err){
        console.log(err);
    }
}

/*const sendTestEmail = async (req,res)=>{
    const params = {
        Source:process.env.EMAIL_FROM,
        Destination:{
            ToAddresses:['naitik.glsbca21@gmail.com'],
        },
        ReplyToAddresses:[process.env.EMAIL_FROM],
        Message:{
            Body:{
                Html:{
                    Charset:"UTF-8",
                    Data:`<html>
                    <h1>Reset Password Link</h1>
                    <p>Please use the following link to reset your password</p>
                    </html>`,
                },
            },
            Subject :{
                Charset:"UTF-8",
                Data:"Password Reset link"
            },
        },
    };
    const emailSent = SES.sendEmail(params).promise();
    emailSent.then((data)=>{
        console.log(data);
        res.json({ok:true});
    })
    .catch((err)=>{
        console.log(err);
    })
};*/

const forgotPassword = async (req, res) => {
    try {
      const { email } = req.body;
      // console.log(email);
      const shortCode = nanoid(6).toUpperCase();
      const user = await User.findOneAndUpdate(
        { email },
        { passwordResetCode: shortCode }
      );
      if (!user) return res.status(400).send("User not found");
  
      // prepare for email
      const params = {
        Source: process.env.EMAIL_FROM,
        Destination: {
          ToAddresses: [email],
        },
        Message: {
          Body: {
            Html: {
              Charset: "UTF-8",
              Data: `
                  <html>
                    <h1>Reset password</h1>
                    <p>Use this code to reset your password</p>
                    <h2 style="color:red;">${shortCode}</h2>
                    <i>VlogIT.com</i>
                  </html>
                `,
            },
          },
          Subject: {
            Charset: "UTF-8",
            Data: "Reset Password",
          },
        },
      };
  
      const emailSent = SES.sendEmail(params).promise();
      emailSent
        .then((data) => {
          console.log(data);
          res.json({ ok: true });
        })
        .catch((err) => {
          console.log(err);
        });
    } catch (err) {
      console.log(err);
    }
  };

  const resetPassword = async(req,res)=>{
    try{
        const { email,code,newPassword }= req.body;
        console.table({email,code,newPassword});
        
        // const matchSecretCode = await User.find({email: email}).select('passwordResetCode').exec();
        // console.log(matchSecretCode);

        const hashedpassword = await hashPassword(newPassword);
        console.log(hashedpassword);


        const user=User.findOneAndUpdate({
            email,
            passwordResetCode:code,
        },
        {
            password : hashedpassword,
            passwordResetCode:"",
        }).exec();

        console.log(user);

        res.json({ok:true});

    }catch(err){
        console.log(err);
        return res.status(400).send("error! Try again");
    }

  };

  const allUsers = async(req,res)=>{
    try{
      const users = await User.find().populate('courses').exec();
      res.json(users);
    }catch(err){
      console.log(err);
      return res.status(400).send("Error fetching all users");
    }
  };

module.exports = {
    register,
    login,
    logout,
    currentUser,
    forgotPassword,
    resetPassword,
    allUsers,
}   