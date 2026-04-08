
import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
     username:{
        type: String,
        required: [true, 'Username is required'],
        minLength: [3, 'Must be at least 3 characters']
     },
     password:{
        type:String,
        requires:true
     },
     email: {
    type: String,
    required: [true, 'Email is required'], // Recommended to add this
   unique: true // Highly recommended for users
  },
})


export const User = mongoose.model("User",UserSchema);