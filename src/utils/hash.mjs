import bcrypt from "bcrypt"


export const hashPassword = async(password)=>{
try{
    const salt = await bcrypt.genSalt(10);
   const hashed = await bcrypt.hash(password,salt)
   return hashed
   }catch(err) {
     return false
   }
}

export const comparePassword = async(plainPassword,hashedPassword) =>{
    try{
        return await bcrypt.compare(plainPassword,hashedPassword)
    } catch{
        return false
    }
}
