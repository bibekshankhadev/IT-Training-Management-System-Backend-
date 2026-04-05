import express from "express";
import {
  createCourse,
  deleteCourse,
  getAllCourse,
  searchCourse,
  updateCourse,
} from "../controllers/coursesController.js";
import upload from "../middlewares/upload.js";

const courseRoute = express.Router();

courseRoute.post("/create-course",upload.single("image"), createCourse);
courseRoute.put("/update-course/:id", updateCourse);
courseRoute.delete("/delete-course/:id", deleteCourse);
courseRoute.get("/get-all-course", getAllCourse);
courseRoute.get("/searchCourse", searchCourse);

export default courseRoute;
