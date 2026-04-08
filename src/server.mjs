
import express from "express"; 
import { loggerMiddleWare } from "./middleware/middleware.mjs";
import mainRoutes  from "./routes/index.mjs"
import cookieParser from "cookie-parser"
import session from "express-session";
import { SECRET_KEY } from "./utils/constants.mjs";
import mongoose from "mongoose";

const app = express()


// Database connection
mongoose.connect("mongodb://127.0.0.1:27017/expressdb")
    .then(() => console.log("Connected to Database"))
    .catch((err) => console.log(`Error: ${err}`));

app.use(express.json())

const PORT = process.env.PORT || 3000

app.use(loggerMiddleWare)
app.use(cookieParser(SECRET_KEY))
app.use(session({
    secret:SECRET_KEY,saveUninitialized:false,
    resave:false,cookie:{maxAge:30000,}
}))


app.use("/api",mainRoutes ) 

app.listen(PORT,()=>{
    console.log(`the server is running in port ${PORT}`)
})
