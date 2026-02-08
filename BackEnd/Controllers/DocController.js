import DocModel from '../Models/DocModel.js'
import ProjectModel from '../Models/ProjectModel.js'
import ErrorResponse from '../Middlewares/ErrorResponse.js';
import path from 'path'
import fs from 'fs'

const uploadDocument = async (req, res) => {
  try {
    const newDocument = await DocModel.create({
      filename: req.file.originalname,
      path: req.file.path,
      projectId: req.body.projectId,
      uploadedBy: req.user.id
    });
    res.status(200).json({ success: true, message: 'new document created successfully', newDocument })
    
  } catch (error) {
     return next(new ErrorResponse('document creation failed', 400))
  }
};



 const getProjectDocuments = async (req, res,next) => {
  try {
    
    const { id } = req.params;
    const user = req.user;
    const project = await ProjectModel.findById(id);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    // const isAdmin = user.role === "ADMIN";
    // const isLead =  user.role === "LEAD"
    // const isDeveloper = user.role === "DEVELOPER"
  
    // if (!isAdmin && !isLead && isDeveloper) {
    //   return res.status(403).json({ message: "Access denied" });
    // }
  
  
    const documents = await DocModel.find({projectId: id })
      .select("filename originalName createdAt uploadedBy");
  console.log({d:documents})
      res.status(200).json({ success: true, message: 'document fetched successfully', documents })
  } catch (error) {
     return next(new ErrorResponse('document fetching failed', 400))
  }
};

const deleteDocument = async(req,res,next)=>{
  console.log(req.params.id)
  try {
    const deleteDoc = await DocModel.findById(req.params.id)
    console.log(deleteDoc)
    const filePath = path.join("uploads", deleteDoc.filename);

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    await deleteDoc.deleteOne();

    res.status(200).json({ success: true, message: ' document deleted successfully!!' })
  } catch (error) {
     return next(new ErrorResponse('failed to delete document', 400))
  }
}


export{uploadDocument,getProjectDocuments,deleteDocument}