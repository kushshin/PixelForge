import ProjectModel from '../Models/ProjectModel.js'
import ErrorResponse from "../Middlewares/ErrorResponse.js";

const createProject = async (req, res,next) => {
  console.log(req.body)
  try {
    const newProject = await ProjectModel.create(req.body);
     res.status(200).json({ success: true, message: 'project created successfully!! please login', newProject })
    
  } catch (error) {
    return next(new ErrorResponse("project creation failed", 400))
  }
};

const assignDeveloper = async (req, res,next) => {
  console.log(req.body)
  try {
    const { projectId, developerId } = req.body;
    const project = await ProjectModel.findById(projectId);
    project.developers.push(developerId);
    const assignedProject = await project.save();
  
     res.status(200).json({ success: true, message: 'project assigned successfully!!', assignedProject })
  } catch (error) {
      return next(new ErrorResponse("project assignment failed", 400))
  }
};

const getAllProjects = async (req, res,next) => {
  try {
    const MyProjects = await ProjectModel.find();
   res.status(200).json({ success: true, message: 'fetched all projects successfully!!', MyProjects })
    
  } catch (error) {
     return next(new ErrorResponse("no project found", 400))
  }
};

const getMyProjects = async (req, res,next) => {
  try {
    const MyProjects = await ProjectModel.find({
      developers: req.user.id
    });
   res.status(200).json({ success: true, message: 'fetched my projects successfully!!', MyProjects })
    
  } catch (error) {
     return next(new ErrorResponse("no project found", 400))
  }
};
const getProjectById = async (req, res,next) => {
  try {
    const MyProject = await ProjectModel.findById(req.params.id);
   res.status(200).json({ success: true, message: 'fetched my projects successfully!!', MyProject })
    
  } catch (error) {
     return next(new ErrorResponse("no project found", 400))
  }
};

export {createProject,assignDeveloper,getMyProjects,getAllProjects,getProjectById}
 