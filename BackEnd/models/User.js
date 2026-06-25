const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
        userName: {
            type: String,
            required: [true, "Please add a userName"],
        },
        userEmail: {
            type: String,
            required: [true, "Please add a userEmail"],
            unique: true,
        },
        password: {
            type: String,
            required: [true, "Please add a password"],
        },
        role: {
        type: String,
        required: true,
        },
    },
    {
        timestamps: true
    }
);

const User = mongoose.model("User", userSchema);
module.exports = User;
