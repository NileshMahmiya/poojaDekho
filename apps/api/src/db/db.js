import mongoose from "mongoose";


const connectDb = async ()=>{
   await  mongoose.connect("mongodb://localhost:27017/testpoojadekho")
   console.log("connect to database")
}

export default connectDb