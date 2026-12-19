import express from 'express'
import { add ,getprd,getid, deleteprd,update} from '../controller/productController.js'
const router=express.Router()
router.post("/add",add)
router.get("/get",getprd)
router.get("/id/:single",getid)
router.delete("/del/:pid",deleteprd)
router.put("/up/:upd",update)
export default router