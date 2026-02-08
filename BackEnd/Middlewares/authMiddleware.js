import jwt from 'jsonwebtoken'

 const authMiddleware =async(req,res,next)=>{
   const token = req.cookies?.Token
  //  console.log({token : token})
    if (!token) {
        return res.status(401).json({error: "authentication failed"})
    }
    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(401).json({ error: 'Authentication failed: Invalid token' });
        }
        req.user = user
        // console.log({usered: req.user.id})
        next()
    })
}

 const checkRole = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied" });
    }
    next();
  };
};

export {authMiddleware,checkRole}