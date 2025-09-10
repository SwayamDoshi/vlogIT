const mongoose = require('mongoose');
const { Schema } = mongoose;
const{ObjectId}=mongoose.Schema.Types;

const lessonSchema = new Schema({
    title:{
        type:String,
        trim:true,
        minlength:3,
        maxlength:320,
        required:true,
    },
    slug:{
        type:String,
        lowercase:true,
    },
    content:{
        type:{},
        minlength:50,
    },
    video:{},
    free_preview:{
        type:Boolean,
        default:false,
    },
},{ timestamps:true });

const courseSchema = new Schema({
    name:{
        type:String,
        trim:true,
        minlength:3,
        maxlength:320,
        required:true,
    },
    slug:{
        type:String,
        lowercase:true,
    },
    description:{
        type:{},
        minlength:50,
        required:true,
    },
    price:{
        type:Number,
        default:499,
    },
    image:{},
    category :String,
    publish:{
        type:Boolean,
        default:false,
    },
    paid:{
        type:Boolean,
        default:true,
    },
    vlogger:{
        type:ObjectId,
        ref:"user",
        required:true,
    },
    lessons:[lessonSchema],

},{timestamps:true});

module.exports= mongoose.model("Course",courseSchema);