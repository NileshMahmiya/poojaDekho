import mongoose from "mongoose";


const dailyMantraSchema = new mongoose.Schema({


    mantra:{
        type:String,
        required:true
    }




},{timestamps:true})




const DailyMantra = mongoose.model("DailyMantra", dailyMantraSchema)

export default DailyMantra