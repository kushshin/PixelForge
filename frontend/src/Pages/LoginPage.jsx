import React, { useState } from 'react'
import { loginAdmin } from '../Api Services/AuthApi'
import { useNavigate } from 'react-router-dom'


function LoginPage() {
  const[email,setEmail] = useState("")
  const[password,setPassword] = useState("")
  const navigate = useNavigate()


  const handleSubmit=async(e)=>{
    e.preventDefault()
    try {
      const res = await loginAdmin({email,password})
      console.log(res.data)
      window.localStorage.setItem("Name", res.data.name);
      window.localStorage.setItem("Role", res.data.role);
      window.localStorage.setItem("userId", res.data.userid);
      if(res.data.role === "ADMIN"){
        navigate("/AdminDashboard")
      }else if(res.data.role === "LEAD"){
        navigate("/lead")
      }else if(res.data.role === "DEVELOPER"){
        navigate('/developers')
      }
      setEmail("")
      setPassword("")
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <div>
      <p className='text-center text-[24px] m-10'>Secure Internal Project Management System</p>
      <div className='flex justify-center m-10'>
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
          <legend className="fieldset-legend">Login</legend>

          <label className="label">Email</label>
          <input type="email" className="input" placeholder="Email" value={email}  onChange={(e)=>setEmail(e.target.value)}/>

          <label className="label">Password</label>
          <input type="password" className="input" placeholder="Password" value={password}  onChange={(e)=>setPassword(e.target.value)} />

          <button className="btn btn-neutral mt-4"onClick={(e)=>handleSubmit(e)}>Login</button>
        </fieldset>
      </div>
    </div>
  )
}

export default LoginPage