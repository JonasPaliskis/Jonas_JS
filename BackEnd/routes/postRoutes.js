const express = require("express");
const router = express.Router();

const { 
    createPost, 
    getAllCatPosts, 
    getOnePost, 
    getAllPosts, 
    updatePost, 
    deletePost,
    likePost, ///post/like/:id
    dislikePost
    } = require("../controllers/postControllers.js");
const { protect } = require("../middleware/authMiddleware.js");

router.route("/create").post(protect, createPost); //.get(protect, getAllMyAds);
router.route("/category/:catID").get(getAllCatPosts);
router.route("/all").get(getAllPosts);

// router.route("/like/:id").put(protect, likePost);
// router.route("/dislike/:id").put(protect, dislikePost);


// router.get("/:id", getOneAd);
router.route("/:id").get(getOnePost).put(protect, updatePost).delete(protect, deletePost);

module.exports = router;