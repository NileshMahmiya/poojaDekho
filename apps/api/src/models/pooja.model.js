import mongoose from "mongoose";


const poojaDetailsSchema = new mongoose.Schema({

title:{
    type:String,
    required:true,

},
poojaDescription:{
type:String,
required:true,
},

price:{
    type:String,
    required:true,

},
poojaThumbnail:{
    type:String,
    required:true
},

poojaPhotos:[{
    type:String,
    required:true
}],

poojaCategory:{
    type:mongoose.Schema.Types.ObjectId,
    required:true,
 ref:"PoojaCategory"
}


},{timestamps:true})




const PoojaDetails = mongoose.model("PoojaDetails", poojaDetailsSchema)

export default  PoojaDetails 