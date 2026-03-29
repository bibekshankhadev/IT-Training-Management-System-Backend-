import User from "../models/userModel.js";
import jwt from "jsonwebtoken"

const authMid = async(req, res, next)=>{
    const token = req.cookies.jwt_token;
    
    if(!token){
        return res.status(403).json({
            status:403,
            success:false,
            message:"Token not provided."
        })
    }

    const verified_token = jwt.verify(token,process.env.SECRET_KEY)
    
    try {
        let userInfo = await User.findById(verified_token.id)
        
        if(!userInfo){
            return res.status(404).json({
            status:404,
            success:false,
            message:"User Not Found."
        })
        }

        req.userInfo = userInfo
        next()
        
        
    } catch (error) {
        res.status(500).json({
            status:500,
            success:false,
            message:"Internal Server Error",
        })
    }




}

export default authMid;