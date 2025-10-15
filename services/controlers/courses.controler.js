const { mockCourses } = require("../data/courses");
const { validationResult } = require("express-validator");


 // CRUD OPERATION

const getAllCourses = (req, res) => res.json(mockCourses);

const getCourseById = (req, res) => {
  const courseId = req.params.id;
  const course = mockCourses.find((course) => course.id === courseId);
  if (!course) {
    return res.status(404).json({ error: "Course not found" });
  }
  res.json(course);
};

const createCourse = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const newCourse = req.body;
  newCourse.id = (mockCourses.length + 1).toString();

  mockCourses.push(newCourse);
  res.status(201).json(newCourse);
};

const updateCourse = (req, res) => {
  const courseId = req.params.id; // غيرت parms لـ courseId عشان الوضوح
  const modifiedCourse = req.body;

  const courseIndex = mockCourses.findIndex((course) => course.id === courseId); // 🚨 findIndex عشان نلاقي مكانه

  if (courseIndex === -1) {
    return res.status(404).json({ error: "Course not found" });
  }

  mockCourses[courseIndex] = {
    ...mockCourses[courseIndex],
    ...modifiedCourse,
    id: courseId,
  };

  res.json(mockCourses[courseIndex]);
};

const deleteCourse = (req, res) => {
  const courseId = req.params.course;
  mockCourses = mockCourses.filter((course) => course.id !== courseId);
  res.status(200).json("course deleted");
};

module.exports = {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
};
