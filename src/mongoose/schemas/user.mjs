
import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
     username:{
        types: mongoose.Schema.Types.String,
        required: [true, 'Username is required'],
        unique: true
     },
     password:{
        types: mongoose.Schema.Types.String,
        requires:true
     },
     email: {
    type: String,
    match: [/.+\@.+\..+/, 'Please fill a valid email address'], // Built-in: regex
  },
})


export const User = mongoose.model("User",UserSchema);