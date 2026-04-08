import { UserRepository } from "../repositories/user-repo.mjs";
import { UserService } from "../services/user-service.mjs";
import { UserController } from "../controllers/user-control.mjs";


export const userFactory = ()=>{
    const userRepo = new UserRepository();
    const userService = new UserService(userRepo);
    const userController = new UserController(userService);
    
    return {userController,
         userRepo,
         userService
    };
}