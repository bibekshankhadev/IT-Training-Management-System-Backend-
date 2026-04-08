import Payment from "../models/paymentModel.js";


export const createPayment = async(req, res)=>{
    try {
        const userId = req.userInfo._id;
    const{courseEnrolled, totalAmount} = req.body

    if(!userId||!courseEnrolled || !totalAmount){
        return res.status(403).json({
            status:403,
            success:false,
            message:"All field should be filled!"
        })
    }
    let paymentResponse = new Payment({
        user:userId,
        courseEnrolled,
        totalAmount,
    })
    await paymentResponse.save();
    res.status(200).json({
        status:200,
        success:true,
        message:"Payment successfull!",
        paymentResponse
    })
    } catch (error) {
        res.status(500).json({
            status:500,
            success:false,
            message:"Internal Server Error"
        })
    }
}

export const updatePayment = async(req, res)=>{
    try {
        const id = req.params.id;
    const paymentStatus = req.body;

    if(!id || !paymentStatus){
        return
    }

    let res = await Payment.findByIdAndUpdate(
        {_id:id},
        {paymentStatus:paymentStatus},
        {new:true}
    )
    res.status(200).json({
        status:200,
        success:true,
        message:"Payment updated successfully!",
        res
    })
    } catch (error) {
        res.status(500).json({
            status:500,
            success:false,
            message:"Internal Server Error"
        })
    }
}

export const getPaymentById = async(req, res)=>{
    
}

export const getAllPayment = async(req, res)=>{}