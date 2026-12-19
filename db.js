import mongoose from 'mongoose'
const mongoURL="mongodb://localhost:27017/student"
export const connect=async()=>{
    try{
        const mongoCon=await mongoose.connect(mongoURL)
        console.log("Mongodb connected")
    }catch(error){
        console.log(error)
         
    }
     
}
