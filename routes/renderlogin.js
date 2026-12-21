import express from 'express'
const route = express.Router();
import { login } from '../Contollers/login.js'
import authenticate from "../middleware/authenticationuser.js";


route.get('/customers/dashboard', authenticate, (req,res)=>{
    res.status(200).json({
        message: "welcome to customer ",
        user: req.user
    })
})

route.get('/admin/dashboard', authenticate, (req,res)=>{
    res.status(200).json({
        message: "welcome to admin ",
        user: req.user
    })
});


route.post("/api/login",login,(req,res)=>{
    res.json({
        message: "sucessfully login",
    })
});

export {route}

