const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
    {
        userID: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: "User",
        },
        catID: {
            type: mongoose.Schema.Types.ObjectId,
            // required: true,
            required: [ true, "Please add category"],
        },
        mealName: {
            type: String,
            required: [ true, "Please add dish name"],
        },
        description: {
            type: String,
            required: [ true, "Please add description of the dish."],
        },
        imageUrl: {
            type: String,
            required: [ true, "Please add image url"],
        },
        rating: {
            type: Number,
            required: [ true, "Please add rating"],

        },
        price: {
            type: Number,
            required: [ true, "Please add price in Euro"],
        },
    },
    {
        timestamps: true,
    }
);


const PostOfMenuItem = mongoose.model("Post", postSchema);
module.exports = PostOfMenuItem;
