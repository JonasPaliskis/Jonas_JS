const asyncHandler = require("express-async-handler");
const MyFav = require("../models/MyFavorites.js");


// @description-  Create user personal favorites
// @route-        "POST"  ~/cat/create
// @access-       PRIVITE admin

const createMyFav = asyncHandler(async (req, res) => {
  if (!req.user.id) { 
    res.status(400);
    throw new Error("Please add required title");
  }

  const myFav = await MyFav.create({
    title: "My favorites", //req.body.title,
    userID: req.user.id,
    postIDs: [], 
  });

  res.status(200).json(myFav);
});

// @description-  Create post to favorites
// @route-        "POST"  ~/fav/add
// @access-       PRIVITE admin


const addPostToFav = asyncHandler(async (req, res) => {
  const { postID } = req.body;

  if (!postID) {
    res.status(400);
    throw new Error("postID is required");
  }

  const updatedFav = await MyFav.findOneAndUpdate(
    { userID: req.user.id },              // find user's favorites
    { $addToSet: { postIDs: postID } },   // add only if not exists
    { new: true }
  );

  if (!updatedFav) {
    return res.status(404).json({ message: "Favorites not found" });
  }

  res.status(200).json(updatedFav);
});

// @description-  Create user personal favorites
// @route-        "POST"  ~/fav/rem
// @access-       PRIVITE admin


const remPostFromFav = asyncHandler(async (req, res) => {
  const { postID } = req.body;

  const updatedFav = await MyFav.findOneAndUpdate(
    { userID: req.user.id },        
    { $pull: { postIDs: postID } }, 
    { new: true }                   
  );

  if (!updatedFav) {
    return res.status(404).json({ message: "Favorite post not found" });
  }

  res.status(200).json(updatedFav);
});



// @description-  get all my fav Posts
// @route-        "GET"  ~fav/myFav/:id (user id)
// @access-       PUBLIC

const getAllMyFav = asyncHandler(async (req, res) => {
  // const userID = req.user.id;
  let { userID } = req.params;

  const myFavs = await MyFav.find({ userID: userID });
  // console.log("FINDING");
  res.status(200).json(myFavs);
});

const deleteFav = asyncHandler(async (req, res) => {
  const deletedFav = await MyFav.findOneAndDelete({
    userID: req.user.id,
  });

  if (!deletedFav) {
    res.status(404);
    throw new Error("Favorites not found");
  }

  res.status(200).json({ message: "Favorites deleted" });
});

module.exports = { 
    createMyFav,
    addPostToFav,
    remPostFromFav,
    getAllMyFav,
    // deleteFav
};
