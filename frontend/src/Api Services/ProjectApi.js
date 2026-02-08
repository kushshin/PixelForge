import axios from 'axios';

const API = axios.create({
    baseURL : "http://localhost:3001/api",
    withCredentials:true,
});



export const allProject = ()=>  API.get("/project/allProjects")
export const createProject = (projData)=>  API.post("/project/createproject",projData)
export const assignProject = (projData)=>  API.post("/project/assignedProjects",projData)
export const projectById = (id)=>  API.get(`/project/projects/${id}`)