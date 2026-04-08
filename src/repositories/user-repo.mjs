import {User} from "../mongoose/schemas/user.mjs"

export class UserRepository{

    async findByEmail(email){
        return await User.findOne({email:email})
    }

    async createUser(userData){
        const user = new User(userData)
        return await user.save()
    }

    async findById(id){
        return await User.findOne({id:id})
    }
}