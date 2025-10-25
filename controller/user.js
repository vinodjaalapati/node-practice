const Users = require("../model/userModel");

const getAllUsers = async(req, res) => {
  const allUsers = await Users.find({});
  res.status(200).json({
    success: true,
    count: allUsers.length,
    data: allUsers,
  });
};

const getUserById = async(req, res) => {
  try {
    const user = await Users.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to find user",
      error: error.message,
    });
  }
}


const createUser = async (req, res) => {
  const { name, email, age } = req.body;

  try {
    const result = await Users.create({ 
      name:name,
      email:email,
      age:age
    });
    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating user",
      error: error.message,
    });
  }
}

const updateUserById = async (req, res) => {
  try {
    const { name, email, age } = req.body;
    
    const user = await Users.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update user",
      error: error.message,
    });
  }
}

const deleteUserById = async(req, res) => {

  try {
    const deleteUser = await Users.findByIdAndDelete(req.params.id);  
    if (!deleteUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }   

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
      data: deleteUser,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete user",
      error: error.message,
    });
  }
}

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUserById,
  deleteUserById
};