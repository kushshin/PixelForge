import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema({
  name: String,
  description: String,
  deadline: Date,
  status: { type: String, enum: ["ACTIVE", "COMPLETED"], default: "ACTIVE" },
  lead: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  developers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }]
}, { timestamps: true });

 const ProjectModel = mongoose.model("Project", projectSchema);
 export default ProjectModel