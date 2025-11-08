import express from 'express';
import dotenv from 'dotenv';
dotenv.config()
import connectDB from './config/db.js'; 
import cookieParser from 'cookie-parser';
import cors from 'cors'; // Add this line to import cors
import authRouter from './routes/auth.routes.js'; // Add this line
const app=express();


const port=process.env.PORT || 5000
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true   // cookie parsing main help karta hai 
}))
app.use(express.json())
app.use(cookieParser())
app.use("/api/auth",authRouter)    // middlewares default always in action for any aftion

app.listen(port,()=>{
    connectDB()
    console.log(`Server is running on port ${port}`)
})

