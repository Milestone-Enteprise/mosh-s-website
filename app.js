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
    origin: "https://milestone-enteprise.github.io",
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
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


//============================================ Gooogle user sign up ================================================================

import { GoogleRoute } from './routes/googlesingup.js';
app.use("/",GoogleRoute);

import { route } from './routes/renderlogin.js';
app.use("/",route);

//=================================================== booking errands  ===============================================================================

import { BookingRoute } from './routes/bookingroute.js';
app.use("/",BookingRoute)  




app.get("/", (req, res) => {
    res.json({ message: "Backend is running" });
});

export default app;