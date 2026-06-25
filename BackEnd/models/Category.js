const mongoose = require("mongoose");

const catSchema = new mongoose.Schema(
    {
        userID: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: "User",
        }, 
        title: {
            type: String,
            required: [ true, "Please add title"],
        },
    },
    {
        timestamps: true,
    }
);

const Category = mongoose.model("Category", catSchema);
module.exports = Category;
