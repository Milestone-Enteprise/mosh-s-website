import express from "express"
import { login, registerContoller } from "../Contollers/user authentication.js";

const Routes = express.Router();


Routes.post("/api/register", registerContoller)

Routes.post("/api/login", login)





export {Routes}