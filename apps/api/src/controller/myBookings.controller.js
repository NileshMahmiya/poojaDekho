import BookedPooja from "../models/booked.pooja.model.js";
import { bookPooja } from "./bookedPooja.controller.js";




export const myBookings = async(req , res)=>{
    try{

const userEmail = req.user?.email 
console.log(userEmail)
if(!userEmail){
    return res.status(400).json({
        status:false,
        message:"Api is not able to fetch user email"
    })
}

const bookings = await BookedPooja.find({email:userEmail}).populate("pooja");


return res.status(200).json({
    status:true,
    message:"All booking by this user is fetched",
    bookings
})




    }catch(err){
        console.log(err)
        return res.status(400).json({
            status:false,
            message:"something went wrong in my booking api"
        })
    }
}