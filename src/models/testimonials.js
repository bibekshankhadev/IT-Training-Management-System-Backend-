import mongoose from "mongoose";

const testimonialSchema = mongoose.Schema({
    rating:{
        type:Number,
        required:true
    },
    comment:{
        type:String,
        required:true
    },
    commentBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true

    }
},
{
    timestamps:true
}

)

const Testimonial = mongoose.model("Testimonial", testimonialSchema);
export default Testimonial;