import { Router } from "express";
import userRouter from "./user.mjs";
import productRouter from "./product.mjs"
import authRouter from "./auth.mjs"

const router = Router()


router.use("/users",userRouter)
router.use("/products",productRouter)
router.use("/auth",authRouter)


export default router


