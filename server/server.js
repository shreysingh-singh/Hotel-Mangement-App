import express from "express"
import cors from "cors"
import "dotenv/config"
import connectDb from "./config/dbConfig.js";
import { clerkMiddleware } from "@clerk/express";
import clerkWebHook from "./Controller/clerkWeebHook.js";



connectDb();

const app = express();




// MiddleWares 
app.use(cors());
app.use(express.json());
app.use(clerkMiddleware());



//Api Controlas
app.post("/api/v1/clerk", clerkWebHook);

//Health Check
app.get("/health",(req, res) => {
    res.status(201).json({
        success:true,
        message: 'Api is Healthy'
    });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Server is running on Port ${PORT}🔥`);
    
})