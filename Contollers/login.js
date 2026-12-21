import jwt from 'jsonwebtoken';
import database from '../config/database.js';
import dotenv from 'dotenv';
dotenv.config();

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

        const users= await database.execute(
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