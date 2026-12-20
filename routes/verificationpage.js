import express  from "express";
import { VerificationofOtp } from "../Contollers/dealswithotp.js";

const VerificationRoute = express.Router();

VerificationRoute.post("/api/verification", VerificationofOtp);


export {VerificationRoute};