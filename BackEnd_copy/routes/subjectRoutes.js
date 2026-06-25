const express = require("express");
const asyncHandler = require("express-async-handler");

const router = express.Router();

const {
    createSubject,
    getAllSubjects,
    getOneSubject,
    updateSubject,
    deleteSubject
} = require("../controllers/subjectControllers");

router.route("/")
    .post(createSubject)
    .get(getAllSubjects);
router.route("/")
    .post(createSubject)
    .get(getAllSubjects);

router.route("/:id")
    .get(getOneSubject)
    .put(updateSubject)
    .delete(deleteSubject);

module.exports = router;