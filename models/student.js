import Express from "express";
import mongoose from "mongoose";
const stdSchema =new mongoose.Schema({
sname:{type:String},
sphone:{type:Number},
semail:{type:String},
spas:{type:String}
})
export default mongoose.model("student",stdSchema)
