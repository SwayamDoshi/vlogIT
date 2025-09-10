const { expressjwt: jwt } = require("express-jwt");
const User= require('../models/user');
const Course = require('../models/course');

const requireSignin = jwt({
    getToken: (req, res) => req.cookies.token,
    secret: process.env.JWT_SECRET,
    algorithms: ["HS256"],
  });

const isVlogger = async(req,res,next)=>{
  try{
    const user = await User.findById(req.auth._id).select('-password').exec();
    if(!user.role.includes("Vlogger")){
      return res.sendStatus(403);
    }
    else{
      next();
    }
  }
  catch(error){
    console.log(error);
  }
};

const isEnrolled = async(req,res,next)=>{
  try{
    const user= await User.findById(req.auth._id).exec();
    const course = await Course.findOne({ slug: req.params.slug }).exec();

    //check if course id is found in user courses array
    let ids=[];
    for(let i = 0; i< user.courses.length ;i++){
      ids.push(user.courses[i].toString());
    }

    if(!ids.includes(course._id.toString())){
      res.sendStatus(403);
    }else{
      next();
    }

  }catch(err){
    console.log(err)
  }
}

module.exports = {
  requireSignin,
  isVlogger,
  isEnrolled,
};
