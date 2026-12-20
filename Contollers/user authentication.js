import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken'
import { database } from '../config/database.js';
import dotenv from 'dotenv';
import {emailSender} from '../Contollers/dealswithotp.js'


dotenv.config();
 export const store = []
 async function registerContoller (req,res){
  
    try{
      const {name,email,phone,username,password} = req.body;
    console.log(name,password,email,phone,username);
    const  [usernameExist ]= await database.query(
        'select customers_username,customer_email from customers where customers_username= ? or customer_email= ?',[username,email]
    )
    
    if(usernameExist.length > 0){
       return res.status(400).json({
            message: 'username already exist try another username or Email'
        });
    } 
        
    const otpcode = Math.random().toString(36).substring(2, 8);
    console.log(otpcode)
    const expireAt = Date.now()+5*60*1000;
    store.push({otpcode,expireAt});
    localStorage.setItem(store)
    console.log(store)
 

    return res.json({
        message: " Enter the Otp sent to your email address",
    }) 
    }catch(error){
        res.status(500).json({ 
            message: error
        })
    }    
}


async function login (req,res){
    try{
        if (!req.body || typeof req.body !== 'object') {
            return res.status(400).json({
                message: 'A JSON request body is required',
            })
        }

        const {email} = req.body
        if (typeof email !== 'string' ||  !email ) {
            return res.status(400).json({
                message: 'Username and password are required',
            })
        }

        const [users] = await database.query(
            'select * from customers where customer_email = ?',[email]
        )
        const user = users[0]
        if(!user){
            return res.status(401).json({
                message: 'Invalid email or password',
            })
        }
        console.log(user)

            const token = jwt.sign(
            {
                id: user.customers_id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES || '3h'
            })
            console.log(token)
        return res.json({
            message:"your have sucessfully login",
            token
        })
     

    }catch(error){
        console.error('Login failed:', error)
        return res.status(500).json({
            message: 'Unable to log in right now,try again later',
        })
    }
}
export { registerContoller, login}
