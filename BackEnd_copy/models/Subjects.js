const mongoose = require("mongoose");

const subjectSchema = new mongoose.Schema(
{
    name: {
        type: String,
        required: true,
    },

    credits: {
        type: Number,
        required: true,
    },

    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
        required: true,
    }
},
{
    timestamps: true,
}
);

module.exports = mongoose.model("Subject", subjectSchema);