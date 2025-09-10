const express = require('express');
const formidable= require('express-formidable');

const router = express.Router();
//middleware
const {requireSignin,isVlogger,isEnrolled} = require('../middlewares');

//controllers folder have the router functon in the auth.js of controllers folder
const {uploadImage,
    removeImage,
    create,read,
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
} =  require(`../controllers/course`);

router.get('/courses',courses);

//image
router.post('/course/upload-image',uploadImage);
router.post('/course/remove-image',removeImage);

//course
router.post('/course',requireSignin,isVlogger,create);
router.put('/course/:slug',requireSignin,update);

router.get('/course/:slug',read);
router.post('/course/video-upload/:vloggerId',requireSignin,formidable(),uploadVideo);
router.post('/course/remove-video/:vloggerId',requireSignin,removeVideo);

//publish and unpublish
router.put('/course/publish/:courseid',requireSignin,publishCourse);
router.put('/course/unpublish/:courseid',requireSignin,unpublishCourse);

///api/course/lesson/${slug}/${course.vlogger}
router.post('/course/lesson/:slug/:vloggerId',requireSignin,addLesson);
router.put('/course/:slug/:lessonId',requireSignin,removeLesson);

//lesson update 
router.put('/course/lesson/:slug/:vloggerId',requireSignin,updateLesson);

//check enrollment
router.get('/check-enrollment/:courseId',requireSignin,checkEnrollment);

//free enrollment
router.post('/free-enrollment/:courseId',requireSignin,freeEnrollment);

//paid enrollment
router.post('/paid-enrollment/:courseId',requireSignin,paidEnrollment);

router.get('/stripe-success/:courseId',requireSignin,stripeSuccess);

//user-courses
router.get('/user-courses',requireSignin,userCourses);

router.get('/user/course/:slug',requireSignin,isEnrolled,read);

//mark completed
router.post('/mark-completed',requireSignin,markCompleted);

router.post('/list-completed',requireSignin,listCompleted);

router.post('/mark-incomplete',requireSignin,markIncompleted);

//category-course
router.get('/course-category/:slug',requireSignin,categoryCourse);


module.exports =router;
