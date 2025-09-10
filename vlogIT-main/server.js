require('dotenv').config();
const mongoose = require('mongoose');
const express = require("express");
const csrf = require('csurf');
var cookieParser = require('cookie-parser')
const cors=  require('cors');
const fs = require('fs');
const morgon = require("morgan");

const csrfProtection = csrf({ cookie:true });

// //db connection
mongoose.connect(process.env.DATABASE, {  useNewUrlParser: true, useUnifiedTopology: true })
.then(()=>{console.log("**DB connected**")})
.catch((err)=>{console.log("DB connection error =>",err)})

//console.log(process.env.DATABASE,"===========================");

//create express app
const app = express();

//apply middlewares
app.use(cors());
app.use(express.json({ limit: "5mb" }));
app.use(cookieParser());
app.use(morgon("dev"));

//using user define middleware is like
// app.use('/',(req,res,next)=>{ code  next(); });

//route in route folder in auth.js
fs.readdirSync('./routes').map((r)=>{
    app.use('/api',require(`./routes/${r}`))
})
//csrf
app.use(csrfProtection);

app.get('/api/csrf-token',(req,res)=>{
    res.json({ csrfToken : req.csrfToken() });
}); 

//port
const port = process.env.PORT || 8000;
app.listen(port,()=> console.log(`server is running on port ${port}`));