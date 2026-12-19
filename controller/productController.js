import prodcts from "../models/prodcts.js";
import student from "../models/student.js";
//create data
 export const add=async(req,res)=>{
    try {
        const {pname,price,pimage}=req.body;//acess data
       const newProduct=await prodcts.create({//mongodb function execute
            pname:pname,
            pimage:pimage,
            price:price
        })
        res.json({
            message:"data added sucessfully",
            success:true
        })
        
    } catch (error) {
        console.log(error)
        res.json({
            message:"failed to add data",
            success:false
        })
    }
}
//retrive all data
export const  getprd=async(req,res)=>{
    try {
        const prod=await prodcts.find()
        res.json({
            message:"Data retrived",
            success:true,
            data:prod
        })
        
    } catch (error) {
        console.log(error)
         res.json({
            message:"Data not retrived",
            success:false
        })
        
    }
}
//retrive one data
export const getid=async(req,res)=>{
    try {
const prodid=req.params.single;
const proddata=await prodcts.findById(prodid)
res.json({
    message:"Retrived",
    success:true,
    dataid:proddata
})        
    } catch (error) {
         console.log(error)
        res.json({
       
        message:"not retrived",
        success:false
        })
        
    }
}
//delete
export const deleteprd=async(req,res)=>{
try {
    const delid=req.params.pid;
    const deleteprd=await prodcts.findByIdAndDelete(delid)
    res.json({
        message:"deleted sucessfully",
        success:true
    })
    
} catch (error) {
    console.log(error)
    res.json({
        message:" not deleted",
        success:false
    })
}
}
 export const update=async(req,res)=>{
    try {
        const updatepd=req.params.upd;
        const {pname,pimage,price}=req.body;
        const updateprd=await prodcts.findByIdAndUpdate(
            updatepd,{
                pname:pname,
                pimage:pimage,
                price:price},
                {new:true}
        )
        res.json({
            message:"updated sucessfuly",
            success:true,
            data:updateprd

        })
        
    } catch (error) {
        console.log(error)
        res.json({
            message:" not updated ",
            success:false

        })
        
    }
 }