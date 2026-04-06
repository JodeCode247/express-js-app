
import express from "express"; 
import { loggerMiddleWare } from "./middleware/middleware.mjs";
import routes from "./routes/index.mjs"
import cookieParser from "cookie-parser"
import session from "express-session";
import { SECRET_KEY } from "./utils/constants.mjs";
import mongoose from "mongoose";

const app = express()


// Database connection
mongoose.connect("mongodb://localhost/expressdb")
    .then(()=>console.log("connected to Dataase"))
    .catch((err)=>console.log(`Error: ${err}`));


app.use(express.json())

const PORT = process.env.PORT || 3000

app.use(loggerMiddleWare)
app.use(cookieParser(SECRET_KEY))
app.use(session({
    secret:SECRET_KEY,
    saveUninitialized:false,
    resave:false,
    cookie:{
        maxAge:30000,
    }
}))


app.use("/api",routes) 


app.get("/",(req,res)=>{
    
})



app.listen(PORT,()=>{
    console.log(`the server is running in port ${PORT}`)
})
//localhost:3000/user