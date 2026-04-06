import { Router } from "express";


const router = Router()

router.get("/",(req,res)=>{

    if ( req.cookies["mycookie"]){
    return res.send({message:"products here"})

    }

    else{
         return res.send({error:"user not authenticated"})
    }
})

export default router