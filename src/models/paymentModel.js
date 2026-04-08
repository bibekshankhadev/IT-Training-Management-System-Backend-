import mongoose from "mongoose";

const paymentSchema = mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    courseEnrolled:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Course",
        required:true,
    },
    totalAmount:{
        type:Number,
        required:true
    },
    paymentStatus:{
        type:String,
        enum:["PENDING","COMPLETE","FAILED"],
        default:"PENDING"
    },
},
{
    timestamps:true
})

const Payment = mongoose.model("Payment",paymentSchema);
export default Payment;