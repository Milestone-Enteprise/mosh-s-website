import express from "express";
import passport from '../config/signinwithgoogle.js'
import jwt from "jsonwebtoken"

const GoogleRoute = express.Router();

GoogleRoute.get("/api/google",passport.authenticate("google",{
    scope:['profile','email']
}));



GoogleRoute.get("/auth/google/callback",passport.authenticate("google",{
    failureRedirect: "https://milestone-enteprise.github.io/mosh-s-website/index.html"
}),(req,res)=>{
    const user = req.user;

    if (!process.env.JWT_SECRET) {
        console.error("JWT_SECRET is not configured");
        return res.status(500).send("Authentication is not configured");
    }

    if (!user?.customers_id) {
        return res.status(401).send("Unable to authenticate Google account");
    }

    const token = jwt.sign(
        {
            id: user.customers_id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES || "3h"
        }
    )
    res.redirect(`https://milestone-enteprise.github.io/mosh-s-website/users#token=${encodeURIComponent(token)}`)
})

export {GoogleRoute}