const Subject = require("../models/Subjects");
const Student = require("../models/Student");

const asyncHandler = require("express-async-handler");

const createSubject = asyncHandler(async (req, res) => {

    const { studentId, name, credits } = req.body;

    const student = await Student.findById(studentId);

    if (!student) {
        res.status(404);
        throw new Error("Student not found");
    }

    const subject = await Subject.create({
        studentId,
        name,
        credits,
    });

    student.subjects.push(subject._id);

    await student.save();

    res.status(201).json(subject);
});


const getAllSubjects = asyncHandler(async (req, res) => {

    const subjects = await Subject.find()
        .populate("studentId");

    res.json(subjects);
});

const getOneSubject = asyncHandler(async (req, res) => {

    const subject = await Subject.findById(req.params.id);

    if (!subject) {
        res.status(404);
        throw new Error("Subject not found");
    }

    res.json(subject);
});

const updateSubject = asyncHandler(async (req, res) => {

    const subject = await Subject.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            new: true,
            runValidators: true,
        }
    );

    res.json(subject);
});

const deleteSubject = asyncHandler(async (req, res) => {

    const subject = await Subject.findById(req.params.id);

    if (!subject) {
        res.status(404);
        throw new Error("Subject not found");
    }

    await Student.findByIdAndUpdate(
        subject.studentId,
        {
            $pull: {
                subjects: subject._id,
            },
        }
    );

    await Subject.findByIdAndDelete(subject._id);

    res.json({
        message: "Subject deleted",
    });
});

module.exports = {
    createSubject,
    getAllSubjects,
    getOneSubject,
    updateSubject,
    deleteSubject
};