import { database } from "../config/database.js";

async function customersBooking(req,res){
    try{
        const {id,errand,name,phone,pickUp,destination,description} = req.body;
        
           const phonenumber = phone.replace("+254","0");
        await database.execute('insert into errands(id,customers_name,customers_phonenumber,pickup_location,destination,errand_type,errand_description) values(?,?,?,?,?,?,?)',[id,name,phonenumber,pickUp,destination,errand,description])    
            res.json({
            message: 'your errand has been placed successfully',
            })
    }catch(error){
        res.status(500);
        throw new Error (error);
    }
}
async function getBooking(req,res){
    try{
        const booking = await database.execute("select errands.id,errand_type,errands.errand_status,errands.errand_description,errands.pickup_location,errands.destination, services.services,services.price from errands inner join services ON errands.errand_type = services.services");
        res.json({
            message: 'this are your bookings',
            booking
        })
        console.log(booking)
    }catch(error){
        throw Error(error);
    }
}

async function deleteBooking(req,res){
    try{ 
        const id = req.params.id
        const deleteErrand = await database.execute('delete from errands where id = ?', [id])
        console.log(id);
        res.json({
            message: "Your Errand has been cancelled",
            deleteErrand
        })
    }catch(error){
        throw Error(error);
    }

}

export {customersBooking,getBooking , deleteBooking };