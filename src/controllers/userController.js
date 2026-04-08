import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"

export const register = async (req, res) => {
  try {
    const { fullName, address, phone, email, password } = req.body;
    let instructorInfo = null
    if(req.body.instructorInfo){
      instructorInfo = JSON.parse(req.body.instructorInfo)
    }
    const image = req.file.filename;


    if (!fullName || !address || !phone || !email || !password || !image) {
      return res.status(403).json({
        status: 403,
        success: false,
        message: "All fields are required.",
      });
    }

    const isExist = await User.findOne({ email });

    if (isExist) {
      return res.status(404).json({
        status: 404,
        success: false,
        message: "User already Exist. Please Proceed to Login.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userResponse = new User({
      fullName,
      address,
      phone,
      email,
      password: hashedPassword,
      image,
      instructorInfo
    });
    await userResponse.save();
    res.status(200).json({
      status: 200,
      success: true,
      message: "User Successfully Registered.",
      user: userResponse,
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      success: false,
      message: "Internal Server Error!!",
    });
  }
};

export const login = async (req, res) => {
  try {
    const {email, password} = req.body;

    const userMatched = await User.findOne({email});
    
    if(!userMatched){
        return res.status(404).json({
            status:404,
            success:false,
            message:"User Not Found. Please register first."
        })
    }

    const passwordMatched = await bcrypt.compare(password, userMatched.password)
    if(!passwordMatched){
        return res.status(401).json({
            status:401,
            success:false,
            message:"Invalid Login Credentials!"
        })
    }

    const token = jwt.sign({
        id:userMatched._id,
        name:userMatched.fullName,
        email:userMatched.email,
        role:userMatched.role
    }, process.env.SECRET_KEY,{
        expiresIn:"1d"
    })

    res.cookie("jwt_token",token).status(200).json({
        status:200,
        success:true,
        message:"Login Successful!",
        user:userMatched,
        token
    })


  } catch (error) {
    res.status(500).json({
      status: 500,
      success: false,
      message: "Internal Server Error!!",
    });
  }
};

export const getMe = async (req, res) => {
  
  
    res.status(200).json({
        status:200,
        success:true,
        message:"User found.",
        user:req.userInfo
    })
};

export const logout = async (req, res) => {
    res.clearCookie("jwt_token").status(200).json({
        status:200,
        success:true,
        message:"Logout Successful!"
    })
};


export const getInstructor = async(req,res)=>{
  try {
    const instructor = await User.find({role:"instructor"});
    if(!instructor){
     return res.status(404).json({
            status:404,
            success:false,
            message:"No instructor found",
            
        })
    }
     res.status(200).json({
            status:200,
            success:true,
            message:"instructor successfully fetched",
            instructor
        })
    
    
  } catch (error) {
    res.status(500).json({
      status: 500,
      success: false,
      message: "Internal Server Error!!",
      error:error.message
    });
  }
}

export const getInstructorById = async(req,res)=>{
  try {
    const id = req.query.id
    if(!id){
      return res.status(404).json({
            status:404,
            success:false,
            message:"No instructor found",
            
        })
    }
    console.log(id);
    
    let instructor = await User.findById(id);
    if(!instructor){
      return res.status(404).json({
            status:404,
            success:false,
            message:"No instructor found",
            
        })
    }
    res.status(200).json({
            status:200,
            success:true,
            message:"Instructor successfully fetched",
            instructor
        })
  } catch (error) {
    res.status(500).json({
      status: 500,
      success: false,
      message: "Internal Server Error!!",
      error:error.message
    });
  }
}