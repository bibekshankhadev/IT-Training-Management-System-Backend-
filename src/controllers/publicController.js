import Contact from "../models/contact.js";
import Testimonial from "../models/testimonials.js";

export const createTestimonial = async (req, res) => {
  try {
    const { rating, comment, commentBy, course } = req.body;
    if (!rating || !comment || !commentBy ||!course) {
      res.status(403).json({
        status: 403,
        success: false,
        message: "All fields are required.",
      });
    }
    const response = new Testimonial({ rating, comment, commentBy, course });
    await response.save();
    res.status(200).json({
      status: 200,
      success: true,
      message: "Your testimonial has been successfully sent!",
      response,
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      success: false,
      message: "Internal Server Error",
    });
  }
};
export const createContact = async (req, res) => {
  try {
    const { fullName, email, purpose, yourMessage } = req.body;
    if (!fullName || !email || !purpose || !yourMessage) {
      return res.status(403).json({
        status: 403,
        success: false,
        message: "All fields should be filled!",
      });
    }
    const response = new Contact({ fullName, email, purpose, yourMessage });
    await response.save();
    res.status(200).json({
      status: 200,
      success: true,
      message: "Your enquiry has been successfully sent!.",
      response,
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      success: false,
      message: "Internal Server Error",
    });
  }
};
export const getContact = async (req, res) => {
  try {
    const contact = await Contact.find();
    if (!contact) {
      res.status(404).json({
        status: 404,
        success: false,
        message: "No enquiry has been found.",
      });
    }
    res.status(200).json({
      status: 200,
      success: true,
      message: "Enquiry list has been fetched!.",
      contact,
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      success: false,
      message: "Internal Server Error",
    });
  }
};
export const getTestimonial = async (req, res) => {
  try {
    const testimonial = await Testimonial.find();
    if (!testimonial) {
      res.status(404).json({
        status: 404,
        success: false,
        message: "No testimonials has been found.",
      });
    }
    res.status(200).json({
      status: 200,
      success: true,
      message: "Testimonials list has been fetched!.",
      testimonial,
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      success: false,
      message: "Internal Server Error",
    });
  }
};
