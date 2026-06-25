const Student = require("../models/Student");
const Subject = require("../models/Subjects");

const asyncHandler = require("express-async-handler");

// const student = await Student.create(req.body);

// res.status(201).json(student);


const createStudent = asyncHandler(async (req, res) => {

    const { firstName, surname, course } = req.body;

    if (!firstName || !surname || !course) {
        res.status(400);
        throw new Error("Please fill all fields");
    }

    const student = await Student.create({
        firstName,
        surname,
        course
    });

    res.status(201).json(student);
});

// const registerUser = asyncHandler(
//     async(req, res) =>{
//         const { firstName, surname, course } = req.body;

//         if (!firstName || !surname || !course) {
//             res.status(400);
//             throw new Error("Please fill all fields");
//         }

//     const student = await Student.create({
//         firstName,
//         surname,
//         course
//     });
  

//     if(student){
//         res.status(201).json({
//             firstName: firstName,
//             surname: surname,
//             course: course,
//         });
//     } else {
//         res.status(400);
//         throw new Error("cANT CREATE");
//     }
// });

const getAllStudents = asyncHandler(async (req, res) => {

    const students = await Student.find()
        .populate("subjects");

    res.json(students);
});

const getOneStudent = asyncHandler(async (req, res) => {

    const student = await Student.findById(req.params.id)
        .populate("subjects");

    if (!student) {
        res.status(404);
        throw new Error("Student not found");
    }

    res.json(student);
});

const searchStudents = asyncHandler(async (req, res) => {

    const query = {};

    if (req.query.firstName) {
        query.firstName = {
            $regex: req.query.firstName,
            $options: "i",
        };
    }

    if (req.query.surname) {
        query.surname = {
            $regex: req.query.surname,
            $options: "i",
        };
    }

    if (req.query.course) {
        query.course = Number(req.query.course);
    }

    const students = await Student.find(query)
        .populate("subjects");

    res.json(students);
});

const updateStudent = asyncHandler(async (req, res) => {

    const student = await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            new: true,
            runValidators: true,
        }
    );

    if (!student) {
        res.status(404);
        throw new Error("Student not found");
    }

    res.json(student);
});


const deleteStudent = asyncHandler(async (req, res) => {

    const student = await Student.findById(req.params.id);

    if (!student) {
        res.status(404);
        throw new Error("Student not found");
    }

    await Subject.deleteMany({
        studentId: student._id,
    });

    await Student.findByIdAndDelete(student._id);

    res.json({
        message: "Student and subjects deleted",
    });
});


module.exports = { 
    createStudent,
    getAllStudents,
    getOneStudent,
    updateStudent,
    deleteStudent,
    searchStudents
};
