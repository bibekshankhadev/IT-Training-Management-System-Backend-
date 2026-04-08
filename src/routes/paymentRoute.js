import express from "express";
import { createPayment, getAllPayment, getPaymentById, updatePayment } from "../controllers/paymentController.js";
import authMid from "../middlewares/authMid.js";
const paymentRoute = express.Router()

paymentRoute.post("/create",authMid,createPayment);
paymentRoute.put("/update",authMid,updatePayment);
paymentRoute.get("/getPayment/:id",authMid,getPaymentById);
paymentRoute.get("/getAllPayment",authMid,getAllPayment);

export default paymentRoute