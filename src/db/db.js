import mongoose from "mongoose";

const dbConnect = ()=>{
    try {
        mongoose.connect(process.env.MONGO_URL)
        console.log("Database connection successful!");
        
    } catch (error) {
        console.log("Database connection failed");
        
    }
}

export default dbConnect;