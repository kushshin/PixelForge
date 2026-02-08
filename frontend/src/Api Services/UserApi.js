import axios from 'axios';

const API = axios.create({
    baseURL : "http://localhost:3001/api",
    withCredentials:true,
});



export const allUsers = ()=>  API.get("/user/allusers")
export const createUser = (userData)=>  API.post("/user/createuser",userData)
export const deleteUser = (id)=>  API.delete(`/user/deleteuser/${id}`)