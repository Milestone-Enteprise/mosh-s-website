import {Strategy as  GoogleStrategy} from "passport-google-oauth20";
import passport from 'passport';
import { database } from "./database.js";
import dotenv from "dotenv";
dotenv.config();

passport.use(

// =====================================uses google as means of login in users --------------=============

    new GoogleStrategy({
        clientID: process.env.GMAIL_CLIENT_ID ,
        clientSecret: process.env.GMAIL_CLIENT_SECRET,
        callbackURL: process.env.GMAIL_CALLBACK_URL,
        scope:['profile','email']
    },
    async (accessToken,refreshToken,profile,done)=>{
        try{
            const email =  profile ?.emails[0]?.value;
            const googleId = profile.id;
            const name = profile.displayName;
            const photo = profile?.photos[0]?.value;

// -----------------------if the users emails is valid ----------------------------------

            if(!email){
                return done(null,false);
            }
           
//===============================check if user exists =======================

            const user = await database.execute('select * from customers  where google_id = ?',[googleId]);
            if(user.length>0){
                return done(null,user[0])
            }

// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> check the email address of the user if it exists <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

            const usersEmail = await database.execute('select * from customers where customer_email=?',[email]);
            if(usersEmail.length > 0){
                const user= usersEmail[0];
                if(!user.google_id){
                     return done(null,false);
                }
                return done(null,user)
            }

// >>>>>>>>>>>>>>>>>>>>>>>>>>>new customer inserted to the database<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

            const customerResult = await database.execute(
                'insert into customers(customers_name,profilepicture,google_id,customer_email,role) values(?,?,?,?,"customer")',
                [name,photo,googleId,email],
                { fullResult: true }
            )
            
            const newUser = await database.execute(
                "select * from customers where customers_id = ?",
                [customerResult.lastInsertId]
            );
            return done(null,newUser[0])
             
        }catch(error){
            console.log(error.message);
             return done(error);
        }
    })
)   

// save the users id for future refrences

passport.serializeUser( async(user,done)=>{
    done(null,user.customers_id);

})

//retrives the users 

passport.deserializeUser(async(id,done)=>{
    const users = await database.execute('select profilepicture,customers_name,customer_email from customers where customers_id = ?',[id]);
    if(users.length === 0){
        return done(null,false);
    }
    return done(null,users[0]);
})

export default passport;


