import express from 'express'
const route = express.Router();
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


export default route

