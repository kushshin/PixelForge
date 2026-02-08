import { Router } from "express";
import { authMiddleware,checkRole } from "../Middlewares/authMiddleware.js";
import {uploadDocument,getProjectDocuments,deleteDocument} from '../Controllers/DocController.js'
import upload from "../Utils/DocMulter.js";
const router = Router()


router.post("/upload",authMiddleware,checkRole("ADMIN", "LEAD"),upload.single("file"),uploadDocument);
router.get("/getdocument/:id",authMiddleware,getProjectDocuments);
router.delete("/deletedocument/:id",authMiddleware,deleteDocument);

export default router
