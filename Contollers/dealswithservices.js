import { database } from "../config/database.js";

async function getServices(req,res){
    const [data]= await database.query(' select * from services');
    res.json({
        message:"successfull retrival",
        data
    })
}

export { getServices }