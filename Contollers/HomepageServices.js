import {database} from "../config/database.js";

async function services(req,res){
    try{
    const [data]=  await database.query("select * from services ")
    if(data.length === 0){
        console.log(' failed to fetch services from database');
        res.status(500).json({
            message:" failed to fetch services from database",
        })
    }
    
    res.json({
        message: "here are the services",
        data
    })
}catch(error){
    console.error("here is the error", error.message);
}
}

export {services}