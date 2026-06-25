const express = require("express");
const router = express.Router();

const {
    createStudent,
    getAllStudents,
    getOneStudent,
    updateStudent,
    deleteStudent,
    searchStudents
} = require("../controllers/studentControllers");

router.route("/")
    .post(createStudent)
    .get(getAllStudents);

router.get("/search", searchStudents);

router.route("/:id")
    .get(getOneStudent)
    .put(updateStudent)
    .delete(deleteStudent);

module.exports = router;