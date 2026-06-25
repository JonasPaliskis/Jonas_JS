const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
{
    firstName: {
        type: String,
        required: true,
    },
    surname: {
        type: String,
        required: true,
    },
    course: {
        type: Number,
        required: true,
    },

    subjects: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Subject",
        }
    ]
},
{
    timestamps: true,
}
);

module.exports = mongoose.model("Student", studentSchema);