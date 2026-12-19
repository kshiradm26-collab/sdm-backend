import Express from "express";
import mongoose from "mongoose";
const product=new mongoose.Schema({
    pname:{type:String},
    pimage:{type:String},
    price:{type:Number}
})
export default mongoose.model("product",product)
 