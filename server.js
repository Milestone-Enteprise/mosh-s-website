import express from 'express';
import cors from 'cors'
import  session from "express-session";
import dotenv from 'dotenv';
import cookieParser from "cookie-parser"
import passport from './config/signinwithgoogle.js';
dotenv.config();

const app = express();

app.use(express.json());

// this is what allow the front end and backend communicate while on different ports

app.use(cors({ 
    origin: "http://localhost:3000",
    credentials : true,
 }));
 


 console.log(
    "Session secret loaded:",
    Boolean(process.env.SEAS_SECRET)
);
app.use(cookieParser())

 app.use(session({
    secret : process.env.SEAS_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie:{
        httpOnly: true,
        maxAge: 1000*60*60,
        sameSite: 'lax',
        secure: false,
    }
}))

// Initialize Passport
app.use(passport.initialize());

// Enable Passport sessions
app.use(passport.session());

//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> for services in the homepage <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

import { servicesRoute } from './routes/servicesroute.js';
app.use("/",servicesRoute);

// ===================================== USER registration function is here ==========================================================
import {Routes} from "./routes/authpage.js"
app.use("/", Routes);

//============================================ Gooogle user sign up ================================================================

import { GoogleRoute } from './routes/googlesingup.js';
app.use("/",GoogleRoute);

//=================================================== verification of otp ===============================================================================
import { VerificationRoute } from './routes/verificationpage.js';
app.use("/",VerificationRoute)


//=================================================== booking errands  ===============================================================================

import { BookingRoute } from './routes/bookingroute.js';
app.use("/",BookingRoute)  



app.listen(6508,()=>{
    console.log('Server is running on port 6508')
})