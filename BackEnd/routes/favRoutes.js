const express = require("express");
const router = express.Router();

const { 
    createMyFav,
    addPostToFav,
    remPostFromFav,
    getAllMyFav,
    // deleteFav
    
    } = require("../controllers/favControllers.js");

const protectAdmin = require("../middleware/adminAuthMiddleware.js");
const { protect } = require("../middleware/authMiddleware.js");


router.route("/").post(protect, createMyFav);
router.route("/add").put(protect, addPostToFav);
router.route("/rem").put(protect, remPostFromFav);
router.route("/myfav/user/:userID").get(protect, getAllMyFav);
// router.route("/myfav/user/:id").delete(protect, deleteFav);


// router.route("/all").get(getAllCat);
// router.route("/:id").get(getOneCat).put(protectAdmin, updateCat).delete(protectAdmin, deleteCat);

module.exports = router;