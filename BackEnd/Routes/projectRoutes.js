import { Router } from "express";
import { authMiddleware,checkRole } from "../Middlewares/authMiddleware.js";
import {createProject,assignDeveloper,getMyProjects,getAllProjects,getProjectById} from '../Controllers/ProjectController.js'
const router = Router()


router.post( "/createproject",authMiddleware,checkRole("ADMIN"), createProject);
router.post("/assignedProjects",authMiddleware,checkRole("LEAD"),assignDeveloper);
router.get("/allProjects",authMiddleware,getAllProjects);
router.get("/myProjects",authMiddleware,getMyProjects);
router.get("/projects/:id",authMiddleware,getProjectById);

export default router
