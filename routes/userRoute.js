const express = require("express");
const router = express.Router();

const {getAllUsers,getUserById,createUser,updateUserById,deleteUserById} = require("../controller/user.js");

router
.get("/", getAllUsers)
.post("/", createUser);

router
.get("/:id", getUserById)
.put("/:id", updateUserById)
.delete("/:id", deleteUserById);


module.exports = router;