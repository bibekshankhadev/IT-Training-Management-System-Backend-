import express from "express"
import dotenv from "dotenv"
import dbConnect from "./src/db/db.js";
import userRouter from "./src/routes/userRoute.js";
import cookieParser from "cookie-parser";
import cors from "cors"
import courseRoute from "./src/routes/courseRoute.js";
import publicRoutes from "./src/routes/publicRoutes.js";
import paymentRoute from "./src/routes/paymentRoute.js";

dotenv.config();

const app = express();
dbConnect();
//APP SETTINGS
app.use(express.json());

app.use(cors({
    origin:["http://localhost:5173", "http://localhost:5174"],
    credentials:true
}))
app.use(cookieParser());

//Routes
app.use("/api/user",userRouter);
app.use("/api/course",courseRoute);
app.use("/api/public",publicRoutes);
app.use("/api/payment",paymentRoute)
//for static files
app.use('/image',express.static('public/user'))

const PORT = process.env.PORT || 4000

app.listen(PORT,()=>{
    console.log(`Server is running on port: ${PORT}`);
    
})