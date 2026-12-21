import {database} from "../config/database.js";

async function services(req,res){
    try{
    const data=  await database.execute("select * from services ")
    return res.json({
        message: "here are the services",
        data
    })
}catch(error){
    console.error("here is the error", error.message);
    return res.status(500).json({
        message: "Failed to fetch services from database",
    })
}
}

export {services}