import axios from 'axios';

const API = axios.create({
    baseURL : "http://localhost:3001/api",
    withCredentials:true,
});




export const docUpload = (docData)=>  API.post("/doc/upload",docData)
export const getDocument = (id)=>  API.get(`/doc/getdocument/${id}`)
export const deleteDocument = (id)=>  API.delete(`/doc/deletedocument/${id}`)
