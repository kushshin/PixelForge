import axios from 'axios';

const API = axios.create({
    baseURL : "http://localhost:3001/api",
    withCredentials:true,
});



export const loginAdmin = (userData)=>  API.post("/auth/login",userData)
