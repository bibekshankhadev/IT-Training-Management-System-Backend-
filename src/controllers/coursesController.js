import Course from "../models/coursesModel.js";

export const createCourse = async (req, res) => {

  const {
    title,
    description,
    category,
    duration,
    fee,
    instructorDetails,
    enrollDeadline,
    preRequisites,
  } = req.body;
  const image = req.file.filename;
  console.log(image);
  
  const syllabus = JSON.parse(req.body.syllabus);

  if (
    !title ||
    !description ||
    !category ||
    !syllabus ||
    !duration ||
    !fee ||
    !enrollDeadline ||
    !preRequisites
  ) {
    return res.status(401).json({
      status: 401,
      success: false,
      message: "All field should be filled.",
    });
  }

  try {
    const courses = new Course({
      title,
      description,
      category,
      syllabus,
      duration,
      fee,
      instructorDetails,
      enrollDeadline,
      preRequisites,
      courseImage:image,
    });
    
    await courses.save();
    res.status(200).json({
      status: 200,
      success: true,
      message: "Courses created successfully",
      course: courses,
    });
  } catch (error) {
    res.status(500).json({
      status: 500,
      success: true,
      message: "Internal Server Error!",
    });
  }
};
export const updateCourse = async (req, res) => {};
export const deleteCourse = async (req, res) => {};
export const getAllCourse = async (req, res) => {
    try {
        const courses = await Course.find();
        if(!courses){
            res.status(404).json({
                status:404,
                success:false,
                message:"No courses found."
            })
        }
        res.status(200).json({
            status:200,
            success:true,
            message:"Courses successfully fetched",
            courses
        })
    } catch (error) {
        res.status(500).json({
      status: 500,
      success: true,
      message: "Internal Server Error!",
    });
    }
};
export const searchCourse = async (req, res) => {
  // console.log(req.query.search);
  // console.log(req.query.category);
  const {search, category} = req.query
  try {
    const courses = await Course.find({title:{$regex:search, $options: "i" },
    category:{$regex:category, $options:"i"}
    })
    if(!courses){
       res.status(404).json({
                status:404,
                success:false,
                message:"The word you have searched doesnot matched with any courses."
            })
    }
    res.status(200).json({
            status:200,
            success:true,
            message:"Search successfully found",
            courses
        })
    
  } catch (error) {
    res.status(500).json({
      status: 500,
      success: true,
      message: "Internal Server Error!",
    });
    
  }
  

};
