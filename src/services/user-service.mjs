import { hashPassword } from "../utils/hash.mjs";
import { GENERIC_RESPONSE } from "../utils/constants.mjs";
import { comparePassword } from "../utils/hash.mjs";

export class UserService{
    constructor(userRepo){
        this.userRepo = userRepo
    }

    async create(email,password,username){
     if(!email || !password || !username) throw new Error("invalid credentials")
    const existing = await this.userRepo.findByEmail(email)
    if (existing) throw new Error("User already exists");
    
    const hashed_password = await hashPassword(password)

    if(!hashed_password) throw new Error("error occured during user creation");

    const response = await this.userRepo.createUser({
        email,username,
        password:hashed_password
    })
    return response
    }

    async authenticate(email,input_password){
        if(!email || !password) throw new Error("invalid credentials")
        const user = await this.userRepo.findByEmail(email)
        if (!user) throw new Error(GENERIC_RESPONSE)
        
        const {password} = user

        const is_auth = await comparePassword(input_password,password)

        if(!is_auth) throw new Error(GENERIC_RESPONSE)
        
        return {message:"login successful"}

        
    }
}