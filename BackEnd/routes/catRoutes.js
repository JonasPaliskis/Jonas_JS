const express = require("express");
const router = express.Router();

const { 
    createCat,
    getAllCat,
    getOneCat, 
    updateCat,
    deleteCat
    } = require("../controllers/catControllers.js");

const protectAdmin = require("../middleware/adminAuthMiddleware.js");

router.route("/").post(protectAdmin, createCat);
router.route("/all").get(getAllCat);
router.route("/:id").get(getOneCat).put(protectAdmin, updateCat).delete(protectAdmin, deleteCat);

module.exports = router;