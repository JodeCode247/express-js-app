import Router from "express"

import { mydb ,GENERIC_RESPONSE} from "../utils/constants.mjs"

const router = Router()



router.post("/",(req,res)=>{
     console.log(req.session.id)
     console.log(req.session)
    const {
        body:{name,password}
          } = req;

    if (!password || !name){
        return res.status(400).send({error:'password and username field are required'})
    }

    const found_user = mydb.find((user)=>user.name === name)
  
 
   if ( found_user && found_user.password === password ){
        req.session.user = {id:found_user.id,name:found_user.name}

        return res.send({user:found_user,message:"user is logged in"}).status(200)
    } 
    
   return res.status(400).status(400).send({error:GENERIC_RESPONSE})
})


router.get("/status",(req,res)=>{
   if(req.session.user){
    return res.status(200).send(req.session.user)
   }

   return res.status(401).send({'err':"Not Authenticated"})
})

router.post("/logout",(req,res)=>{
   if(req.session.user){
    req.logout((err)=>{
    if (err) return res.sendStatus(400)
    return res.status(200).send(req.session.user)
    
    })
   }

   return res.status(401).send({'err':"Not Authenticated"})
})



router.post("/cart",(req,res)=>{
    if(!req.session.user) return res.sendStatus(401)
    const {
        body:{item,price,count}
    } = req

    const {user_cart} = req.session

    if(user_cart){
   
    if(!price) return res.status(400).send({err:"price not added"})

    if (!item) return res.status(400).send({err:"item not added"})
     
 const itemIndex = user_cart.findIndex(cart_item => cart_item.item === item);
 if (itemIndex > -1){
    user_cart[itemIndex].count += count
    if ( count  <= 0){
        user_cart.splice(itemIndex,1);
    } else if (price){
        user_cart[itemIndex].price = price;
    }
 }
 else{
    if (count > 0) {
        user_cart.push({item,price,count});
    }
 }
}
else{
    req.session.user_cart=[{item,price,count}]
}

  return res.send({message:"Item added to cart"});
})


router.get("/cart",(req,res) =>{
   if (!req.session.user) return res.sendStatus(401)

    return res.send(req.session.user_cart ?? [])
})


    
    


export default router 