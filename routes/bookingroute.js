import express from "express";
import { customersBooking ,deleteBooking,getBooking} from "../Contollers/dealswithbookings.js";
import authenticate from "../middleware/authenticationuser.js";


const BookingRoute = express.Router()

BookingRoute.post('/api/bookederrand',authenticate,customersBooking);
BookingRoute.get('/api/getbooking',authenticate,getBooking);
BookingRoute.delete("/api/cancellederrand/:id",authenticate,deleteBooking);


export {BookingRoute};
