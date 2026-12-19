import express from 'express'
import {connect} from './db.js'
import router from './routes/productroute.js'
import cors from 'cors'
const app=express()
app.use(express.json())
connect()
app.use(cors())
app.use("/api",router)
app.listen (5000,()=>{
    console.log(" My Express application runnings")
    console.log("express apllication running on 5000")
})
