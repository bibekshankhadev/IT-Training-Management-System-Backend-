import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    fullName:{
        type:String,
        required:true
    },
    address:{
        type:String,
        required:true
    },
    phone:{
        type:Number,
        required:true,
        unique:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:["student","instructor","admin"],
        default:"student"
    },
    instructorInfo:{
        tag:{
            type:String,
            required: function (){
                return this.role==="instructor"
            }
        },
        skill:{
            type:[String],
            required: function (){
                return this.role==="instructor"
            }
        },
        bio:{
            type:String,
            required: function (){
                return this.role==="instructor"
            }
        },
        experience:{
            type:Number,
            required: function (){
                return this.role==="instructor"
            }
        },
        certification:{
            type:[String]
        }
        
    },
    image:{
        type:String,
    }

},
{
    timestamps:true
})

const User = mongoose.model("User", userSchema)
export default User;