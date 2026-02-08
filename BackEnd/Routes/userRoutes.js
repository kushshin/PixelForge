import { Router } from "express";
import { authMiddleware,checkRole } from "../Middlewares/authMiddleware.js";
import { createUser,getAllusers,deleteUser } from "../Controllers/userController.js";
const router = Router()

router.post('/createuser',authMiddleware,checkRole("ADMIN"),createUser)
router.get('/allusers',authMiddleware,getAllusers)
router.delete('/deleteuser/:id',authMiddleware,deleteUser)

export default router