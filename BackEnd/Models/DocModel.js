import mongoose from 'mongoose'

const documentSchema = new mongoose.Schema({
  filename: String,
  filePath: String,
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project" },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

 const DocModel = mongoose.model("Document", documentSchema);
 export default DocModel