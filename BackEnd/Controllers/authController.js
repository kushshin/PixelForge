import UserModel from '../Models/UserModel.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import ErrorResponse from '../Middlewares/ErrorResponse.js'

 const login = async (req, res,next) => {
  const { email, password } = req.body;

  const user = await UserModel.findOne({ email });
  if (!user) return next (new ErrorResponse( 'Invalid credentials',400 ))

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return next (new ErrorResponse( 'Invalid credentials',400 ))

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
   res.cookie("Token",token)
  //  res.cookie("Token",token,{httpOnly: true,secure:true, sameSite:'None'})

  res.status(200).json({userid : user._id , name : user.name, email : user.email , role : user.role,message : 'user loggedIn successfully!! '})
//   res.status(200).json({userid : user._id , username : user.username, email : user.email , role : user.role,IsBlocked : user.IsBlocked,success :true, message : 'user loggedIn successfully!! '})
};

export{login}