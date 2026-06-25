const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    getOneUser,
    getAllUsers,
    updateUser,
    deleteUser
  } = require("../controllers/userControllers.js");

  const { protect } = require("../middleware/authMiddleware.js");
  const protectAdmin = require("../middleware/adminAuthMiddleware.js");

// http://localhost:8000/users/register
router.post("/register", registerUser);
// http://localhost:8000/users/login
router.post("/login", loginUser);
// http://localhost:8000/users/all
router.get("/all",  protectAdmin, getAllUsers);
// http://localhost:8000/users/user
router.route("/:id").get(protectAdmin, getOneUser).put(protectAdmin, updateUser).delete(protectAdmin, deleteUser);

module.exports = router;
