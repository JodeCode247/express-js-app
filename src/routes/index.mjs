import { Router } from "express";
import userRouter from "./user-routes.mjs";


const routes = Router()

routes.use('/user',userRouter)


export default routes 