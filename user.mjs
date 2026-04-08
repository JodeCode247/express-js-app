// import { Router } from "express"; 
// import { mydb } from "./src/utils/constants.mjs";

// const router = Router();


// router.get('/',(req,res)=>{
//     res.cookie("greeting","Hello john",{maxAge:8000900})
//     res.cookie("greet","Hello mik")
//     res.send(mydb)
// })



// router.get('/:id',(req,res)=>{
//     const parsed_id = Number(req.params.id)
//     console.log(req.cookies)

//     if (isNaN(parsed_id)){
//          return res.json({error:"id must be a number"})
//     }
    
//     const found_user = mydb.find((user)=>user.id==parsed_id)

//     if(!found_user){
//         return res.status(400).send({error:"user not found"})
//     }
    
//     return res.send(found_user)

// })

// router.post('/',(req,res)=>{
//     const {body} = req
//     console.log(body.name)  
//     // const new_user = {id:mydb.length+1} this is a cool way of doing it
//     //but the problem lies on, that a user is deleted a new user takes their id
//     //to avoid this

//     const new_user = {id:mydb[mydb.length-1].id+1,...body}

//     mydb.push(new_user)

//     return res.send(mydb)
// })

// router.delete('/:id',(req,res)=>{
    
//     const param_id = Number(req.params.id)

//     if (isNaN(param_id)){
//         return res.send({message:"not a number"}).status(400)
//     }
     
//      const find_index = mydb.findIndex((user)=>user.id==param_id)

//      if (find_index ==-1){
//          return res.send({message:"user not found"}).status(400)
//      }
//      console.log(find_index)

//     mydb.splice(find_index,1)
    
//     return res.send(mydb).status(200)
// })


// export default router