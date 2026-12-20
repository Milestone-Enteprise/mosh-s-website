import express from 'express';
import { services } from '../Contollers/HomepageServices.js';

 const servicesRoute = express.Router()


servicesRoute.get("/api/services",services)

export {servicesRoute}