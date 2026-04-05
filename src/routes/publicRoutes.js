import express from "express";
import { createContact, createTestimonial, getContact, getTestimonial } from "../controllers/publicController.js";


const publicRoutes = express.Router()

publicRoutes.post("/create-testimonial",createTestimonial);
publicRoutes.post("/create-contact",createContact);
publicRoutes.get("/get-testimonial",getTestimonial);
publicRoutes.get("/get-contact", getContact);

export default publicRoutes;