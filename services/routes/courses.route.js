const {
  getAllCourses,
  createCourse,
  getCourseById,
  updateCourse,
  deleteCourse,
} = require("../controlers/courses.controler");
const express = require("express");
const validationSchema = require("../middlewares/validationsSchema");
const router = express.Router();

app.get("/courses", getAllCourses);
app.get("/:id", getCourseById);
app.post("/courses", validationSchema, createCourse);
app.patch("/:id", updateCourse);
app.delete("/:course", deleteCourse);
module.exports = router;
