const mongoose = require("mongoose");

const myFavSchema = new mongoose.Schema(
  {
    userID: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    title: {
      type: String,
      required: [true, "Please add title"],
    },
    postIDs: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Post", // name of your Post model
      },
    ],
  },
  {
    timestamps: true,
  }
);

const myFav = mongoose.model("myFav", myFavSchema);
module.exports = myFav;