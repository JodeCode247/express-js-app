
import { Router } from "express"; 
import { userFactory } from "../factories/user-factory.mjs";

const router = Router()

// Destructure the controller from our factory
const {userController} = userFactory()


// user-routes.mjs
router.post("/register", (req, res) => userController.register(req, res));


router.post("/login",(req, res) =>userController.login(req, res))


export default router;
