import nodemailer from "nodemailer";
import { database } from "../config/database.js";
import bcrypt from 'bcrypt'
import { Resend } from 'resend';
import {Strategy as GoogleStrategy, Strategy} from "passport-google-oauth20";
import passport from 'passport';
import { store } from "./user authentication.js";



 async function emailSender(email,name){


const resend = new Resend(process.env.RESEND_SECRET);
resend.emails.send({
  from: 'mmikeelvis001@gmail.com',
  to: email,
  subject: 'otp Code',
  html: `<p>Mosh wa Errand is here to help you ${name} with you everyday Errands.Get more without the hustle.We tulia Mosh ako kwa Ground</p>
       <p> Your otp code is <strong>${otpcode}</strong> </p>
       <p> it Expires in<strong>5 minutes</strong></p>`
       ,
});
}



async function VerificationofOtp(req,res){
    try{
    const {otpentered,name,email,phone,username,password} = req.body;
    if(otpentered === null||otpentered.length<6){
       return res.status(404).json({
            message: "Enter all six letter sent"
        })
    } 
passport.use(
    new GoogleStrategy({
        clientID: process.env.GMAIL_CLIENT_ID ,
        clientSecret:process.env.GMAIL_CLIENT_SECRET,
        callbackURL: process.env.GMAIL_CALLBACK_URL
    },

    async (accessToken,refreshToken,profile,done)=>{
        try{
            const email = await profile.email[0].value;
            console.log(done(null,profile));
        }catch(error){
            console.error(error.message);
        }
    }
)) 


 
    if (expiryTime < Date.now()) {
        return res.status(400).json({ message: "Code expired or not found. Request a new one." });
        }
    if (otpentered !== otpGenerated) {
    return res.status(400).json({ message: "Incorrect code." });
    }

    const hashedpassword = await bcrypt.hash(password,8);
     await database.execute("insert into customers (customers_name,customer_email,customers_phonenumber,customers_username,customers_password,role) values(?,?,?,?,?,'customer')",[name,email,phone,username,hashedpassword]);
    return res.status(201).json({
        message: "Your account has been created sucessfully",
    })   
}catch(error){
    throw new Error(error);
}
 }

 export {emailSender,VerificationofOtp}

 /*
passport.use(
    new GoogleStrategy({
        clientID: process.env.GMAIL_CLIENT_ID ,
        clientSecret:process.env.GMAIL_CLIENT_SECRET,
        callbackURL: process.env.GMAIL_CALLBACK_URL
    },

    async (accessToken,refreshToken,profile,done)=>{
        try{
            const email = await profile.email[0].value;
            console.log(done(null,profile));
        }catch(error){
            console.error(error.message);
        }
    }
)) */
