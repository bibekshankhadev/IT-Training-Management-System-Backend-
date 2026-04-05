import mongoose from "mongoose";

const courseSchema = mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    category:{
        type:String,
        required:true
    },
    syllabus:[
        {title:{
            type:String,
            required:true,
            trim:true
        },
        topics:[{
            type:String,
            required:true
        }]
    }
    ],
    duration:{
        type:String,
        required:true
    },
    fee:{
        type:Number,
        required:true
    },
    instructorDetails:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    enrollDeadline:{
        type:Date,
        required:true
    },
    preRequisites:[{
        type:String
    }],
    courseImage:{
        type:String,
        required:true
    }
},
{
    timestamps:true
})

const Course = mongoose.model("Course",courseSchema);
export default Course;