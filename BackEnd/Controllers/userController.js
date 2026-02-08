import ErrorResponse from "../Middlewares/ErrorResponse.js";
import UserModel from "../Models/UserModel.js";
import bcrypt from 'bcrypt'

const createUser = async (req, res, next) => {
  console.log(req.body)
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password || !role) {
      return next(new ErrorResponse("All fields are required", 400))
    }
    const user = await UserModel.findOne({name})
    if (user) { return next(new ErrorResponse('user already exists', 401)) }

    const hashedPassword = await bcrypt.hash(password, 10)
    const newUser = await UserModel.create({ name, email, password: hashedPassword, role });
    res.status(200).json({ success: true, message: 'user registered successfully!! please login', newUser })
  } catch (error) {
    return next(new ErrorResponse('user registration failed', 400))
  }

};

const getAllusers = async (req,res,next)=>{
  try {
    const allUsers = await UserModel.find()
     res.status(200).json({ success: true, message: 'fetched all users successfully!!', allUsers })
  } catch (error) {
    return next(new ErrorResponse('user registration failed', 400))
  }
}

const deleteUser = async(req,res,next)=>{
  try {
    const deleteuser = await UserModel.findById(req.params.id)
      res.status(200).json({ success: true, message: ' user deleted successfully!!', deleteuser })
  } catch (error) {
    return next(new ErrorResponse('failed to delete user', 400))
  }
}

export { createUser,getAllusers,deleteUser }