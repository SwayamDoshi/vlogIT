const AWS = require('aws-sdk');
const { nanoid }= require('nanoid');
const awsConfig={
    accessKeyId:process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey:process.env.AWS_SECRET_ACCESS_KEY,
    region:process.env.AWS_REGION,
    apiVersion:process.env.AWS_API_VERSION,
};
const s3=new AWS.S3(awsConfig);
const Course = require('../models/course');
const slugify = require('slugify');
const {readFileSync} = require('fs');
const User = require('../models/user');
// const { URLSearchParams } = require('url');
const stripe = require('stripe')(process.env.STRIPE_SECRET);
const Completed= require('../models/completed');

const uploadImage = async(req,res)=>{
    //console.log(req.body);
    try{
        const {image}= req.body;
        if(!image) return res.status(400).send("No Image");

        const base64Data=new Buffer.from(image.replace(/^data:image\/\w+;base64,/,""),"base64"
        );
        let type= image.split(";")[0].split("/")[1];
        //image params
        const params={
            Bucket:"vlogit-bucket",
            Key:`${nanoid()}.${type}`,
            Body:base64Data,
            ACL:'public-read',
            ContentEncoding:"base64",
            ContentType:`image/${type}`,
        };

        //upload to s3
        s3.upload(params,(err,data)=>{
            if(err){
                console.log(err);
                return res.sendStatus(400);
            }
            console.log("Image upload data ==>",data);
            res.send(data);
        })
    }catch(err){
        console.log(err);
    }

};

const removeImage = async(req,res)=>{
    try{
        const {image}=req.body;
        const params={
            Bucket: image.Bucket,
            Key:image.Key,
        };
        //send remove req to AWS
        s3.deleteObject(params,(err,data)=>{
            if(err){
                console.log(err);
                res.sendStatus(400);
            }
            res.send({ok:true});
        })
    }
    catch(err){
        console.log(err);
    }
};

const create = async(req,res)=>{
    console.log("Create Course ==>>>  ",req.body);
    try{
        const alreadyExist = await Course.findOne({
            slug:slugify(req.body.name.toLowerCase()),
        });
        if(alreadyExist){
            return res.status(400).send("Title is Taken");
        };

        const course= await new Course({
            slug:slugify(req.body.name),
            vlogger:req.auth._id,
            ...req.body,
        }).save();

        res.json(course);
    }
    catch(err){
        console.log(err);
        return res.status(400).send("Course Create Failed try again later");
    }
};

const read = async(req,res)=>{
    try{
        //console.log(req.params.slug);
        const course = await Course.findOne({ slug:req.params.slug })
        .exec();
        res.json(course);
    }catch(error){
        console.log(error);
    }
};

const uploadVideo = async(req,res)=>{
    try{
        // console.log("Req user id :",req.auth._id);
        // console.log("req.params.vloggerId :",req.params.vloggerId);
        // return;

        if(req.auth._id != req.params.vloggerId){
            return res.status(400).send('Unauthorized');
        }

        const { video }= req.files;
        //console.log(video);
        if(!video) return res.status(400).send("No video ");

        //video params
        const params={
            Bucket:"vlogit-bucket",
            Key: `${nanoid()}.${video.type.split("/")[1]}`, //video/mp4
            Body: readFileSync(video.path),
            ACL:"public-read",
            ContentType:video.type,
        };

        //upload to S3
        s3.upload(params,(err,data)=>{
            if(err){
                console.log(err);
                res.sendStatus(400);
            }
            console.log(data);
            res.send(data);
        })
    }
    catch(error){
        console.log(error);
        //res.status(400).send("Video not uploaded");
    }

};

const removeVideo = async(req,res)=>{
    try{
        if(req.auth._id != req.params.vloggerId){
            return res.status(400).send('Unauthorized');
        }
        const video = req.body;
        console.log(video);
    
        if(!video) return res.status(400).send("No video ");

        //video params
        const params={
            Bucket:video.Bucket,
            Key: video.Key //video/mp4  
        };

        //upload to S3
        s3.deleteObject(params,(err,data)=>{
            if(err){
                console.log(err);
                res.sendStatus(400);
            }
            console.log(data);
            res.send({ok:true});
        })
    }
    catch(error){
        console.log(error);
        //res.status(400).send("Video not uploaded");
    }
};

const addLesson= async(req,res)=>{
    try{
        const {slug,vloggerId}=req.params;
        const {title,content,video}=req.body;

        if(req.auth._id != req.params.vloggerId){
            return res.status(400).send('Unauthorized');
        }
        const updated=await Course.findOneAndUpdate(
            {slug},
            {$push:{lessons:{title,content,video,slug:slugify(title)}}},
            {new:true}
        ).populate("vlogger","_id name").exec();
        res.send("Lesson added");
    }
    catch(error){
        console.log(error);
        return res.status(400).send("Add lesson Failed")
    }
};

const update=async(req,res)=>{
    try{
        const {slug}=req.params;
        //console.log("slug of the course ------",slug);
        const course= await Course.findOne({slug}).exec();
        console.log("course found from update lessons is =>",course);
        

        if(req.auth._id != course.vlogger) return res.status(400).send("Unauthorized");

        const updated= await Course.findOneAndUpdate({slug},req.body,{new:true}).exec();
        res.json(updated);
    }
    catch(error){
        console.log(error);
        res.status(400).send("Update course Failed.. ");
    }
};

const removeLesson=async(req,res)=>{
    try{
        const {slug,lessonId}=req.params;
        const course= await Course.findOne({slug}).exec();
        console.log("course from remove lessons is ==>>",course);
        
    
        if(req.auth._id != course.vlogger) return res.status(400).send("Unauthorized");

        const findlesson= await Course.findByIdAndUpdate(course._id,{
            $pull:{lessons:{_id:lessonId}}
        }).exec();
        res.json({ok:true});
    }
    catch(error){
        console.log(error);
        res.status(400).send("Lessons deleted Failed.. ");
    }
};
const updateLesson=async(req,res)=>{
    //console.log("lesson updated",req.body);
    try{
        const {slug}=req.params;
    const {_id,title,content,video,free_preview}=req.body;

    const course= await Course.findOne({slug}).select("vlogger").exec();
    //console.log("course vlogger id ->",course.vlogger != req.auth._id);
    
    if(course.vlogger != req.auth._id) return res.status(400).send("Unauthorized");

    const updated= await Course.updateOne(
        {"lessons._id":_id},
        {
        $set:{
            "lessons.$.title":title,
            "lessons.$.content":content,
            "lessons.$.video":video,
            "lessons.$.free_preview":free_preview,
        }
    },
    {new:true},
    ).exec();
    console.log("updated===>>>> ",updated);
    res.json({ok:true});
    }
    catch(error){
        console.log(error);
        res.status(400).send("Update Lessons Failed.. ");
    }
};

const publishCourse = async(req,res)=>{
    try{
        const {courseid}=req.params;
        const course= await Course.findById(courseid).select('vlogger').exec();
        console.log("courseID==>>>",courseid);
        console.log("course details ==>",course);
        console.log("req.auth._id ==>",req.auth._id);
        if(course.vlogger != req.auth._id) return res.status(400).send("Unauthorized");

        const updated = await Course.findByIdAndUpdate(courseid,{publish:true},{new:true}).exec();
        res.json(updated);

    }catch(error){
        console.log(error);
        res.status(400).send("Publish Course Failed.. ");
    }
};

const unpublishCourse = async(req,res)=>{
    try{
        const {courseid}=req.params;
        const course= await Course.findById(courseid).select('vlogger').exec();
        console.log("courseID==>>>",courseid);
        console.log("course details ==>",course);
        console.log("req.auth._id ==>",req.auth._id);
        
        if(course.vlogger != req.auth._id) return res.status(400).send("Unauthorized");

        const updated = await Course.findByIdAndUpdate(courseid,{publish:false},{new:true}).exec();
        res.json(updated);

    }catch(error){
        console.log(error);
        res.status(400).send("Unpublish Course Failed.. ");
    }
}; 

const courses = async(req,res)=>{
    const all= await Course.find({publish:true}).populate('vlogger','_id name').exec();
    res.json(all);
}

const checkEnrollment = async(req,res)=>{
    const {courseId}=req.params;

    //find courses of the currently logged in user
    const user= await User.findById(req.auth._id).exec();

    //check if course id is found in user courses array
    let ids=[];
    let length=user.courses && user.courses.length;
    for (let i =0; i < length ; i++){
        ids.push(user.courses[i].toString())
    }
    res.json({
        status:ids.includes(courseId),
        course:await Course.findById(courseId).exec(),
    })
};

const freeEnrollment = async(req,res)=>{
    try{
        //check if course is free or paid
        const course = await Course.findById(req.params.courseId).exec();

        if(course.paid) return ;

        const result = await User.findByIdAndUpdate(req.auth._id,{
            $addToSet: { courses: course._id},
        }, {new:true}).exec();

        res.json({
            message:"Congratulations You have successfully enrolled",
            course,
        });
    }catch(err){
        console.log("free enrollment error",err);
        return res.status(400).send('Enrollment create failed');
    }
};

const paidEnrollment = async(req,res)=>{
    try{
        //check if course is paid or free
        const course = await Course.findById(req.params.courseId).populate('vlogger').exec();
        if(!course.paid) return;

        //application fee 30% platform fee
        const fee= (course.price * 30) /100;

        //stripe session
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            mode:'payment',
            line_items: [
                {
                    price_data: {
                        currency: 'inr',
                        product_data: {
                            name: course.name,
                        },
                        unit_amount: Math.round(course.price.toFixed(2) * 100),
                    },
                    quantity: 1,
                },
            ],
            payment_intent_data: {
                application_fee_amount: Math.round(fee.toFixed(2) * 100),
                transfer_data: {
                    destination: course.vlogger.stripe_account_id,
                },
            },
            success_url: `${process.env.STRIPE_SUCCESS_URL}/${course._id}`,
            cancel_url: process.env.STRIPE_CANCEL_URL,
        });
        
        console.log("session id  =>>", session);
        

        const data=await User.findByIdAndUpdate(req.auth._id,{
            stripeSession :session
        },{new:true}).exec();
        //console.log("stripe session stored in user  =>>",data);

        res.send(session.id);

    }catch(err){
        console.log("paid enrollment ",err);
        return res.status(400).send("Enrollment failed")
    }
}

const stripeSuccess= async(req,res)=>{
    try{
        const course = await Course.findById(req.params.courseId).exec();

        //get user from db to get stripe session id
        const user=await User.findById(req.auth._id).exec();

        console.log("user in stripeSuccess server ===>>>",user);

        //if no stripe session return
        if(!user.stripeSession.id) return res.sendStatus(400);

        //retrive stripe session
        const session = await stripe.checkout.sessions.retrieve(user.stripeSession.id);
        console.log("Stripe Success",session);

        //if session payment status is paid, push course to user's course []
        if(session.payment_status ==="paid"){
            const result = await User.findByIdAndUpdate(req.auth._id,{
                $addToSet: { courses: course._id},
                $set:{stripeSession :{}},
            }, {new:true}).exec();
        }
        res.json({success:true,course});

    }catch(err){
        console.log("stripe success ",err);
        res.json({success:false});
    }
};

const userCourses = async(req,res)=>{
    try{
        const user = await User.findById(req.auth._id).exec();
        const courses = await Course.find({_id:{$in:user.courses}}).populate('vlogger',"_id name").exec();
        res.json(courses);

    }catch(err){
        console.log("user courses ",err);
    }
};

const markCompleted = async(req,res)=>{
    const {courseId,lessonId}= req.body;
    console.log("courseId,lessonId",courseId,lessonId);

    //find if user with that course is already created
    const existing= await Completed.findOne({
        user:req.auth._id,
        course:courseId,
    }).exec();

    if(existing){
        //update
        const updated= await Completed.findOneAndUpdate({
            user:req.auth._id,
            course:courseId
        },{
            $addToSet:{ lessons : lessonId},

        },{new:true}).exec();
        res.json({ok:true});
    }
    else{
        //create new
        const created= await new Completed({
            user:req.auth._id,
            course:courseId,
            lessons:lessonId,
        }).save();

        res.json({ok:true});
    }
};

const listCompleted= async(req,res)=>{
    try{
        const list= await Completed.findOne({user:req.auth._id,course:req.body.courseId}).exec();
        list && res.json(list.lessons);
    }catch(err){
        console.log(err);
    }
};

const markIncompleted= async(req,res)=>{
    try{
        const {courseId,lessonId}= req.body;

        const updated= await Completed.findOneAndUpdate({
            user:req.auth._id,
            course:courseId
        },{
            $pull:{lessons:lessonId},

        },{new:true}).exec();

        res.json({ok:true});
    }catch(err){
        console.log(err);
    }
};

const categoryCourse= async(req,res)=>{
    try{
        const {slug}= req.params;
        // console.log("category is =>>>",slug);

        const data= await Course.find({category:slug}).populate('vlogger','_id name').exec();
        // console.log("courses fetched ==>> ",data);
        res.json(data);

    }catch(err){
        console.log(err);
    }
}

module.exports={
    uploadImage,
    removeImage,
    create,
    read,
    uploadVideo,
    removeVideo,
    addLesson,
    update,
    removeLesson,
    updateLesson,
    publishCourse,
    unpublishCourse,
    courses,
    checkEnrollment,
    freeEnrollment,
    paidEnrollment,
    stripeSuccess,
    userCourses,
    markCompleted,
    listCompleted,
    markIncompleted,
    categoryCourse,
};