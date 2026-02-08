import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Cookie from 'js-cookie';


function Navbars() {

  const userId = window.localStorage.getItem('userId')
  const Role = window.localStorage.getItem('Role')
  const name = window.localStorage.getItem('Name')
  const navigate = useNavigate()

  const handleLogout = () => {
    Cookie.remove("Token");
    window.localStorage.clear("");
    navigate("/");

  }
  return (
    <div className='bg-base-100 w-full md:h-16 flex items-center  justify-between px-4 '>
       <a className="text-xl">PIXELFORGE NEXUS</a>
      <div className=' hidden md:flex gap-4 items-center'> 
      <div className=' hidden md:flex tems-center gap-4 text-[#bbbb8e]'>
         <p>{name}</p>
         <p>{Role}</p>
            {Role === "ADMIN" ?<a href="/AdminDashboard">DashBoard</a>:""}
            {Role === "LEAD" ?<a href="/lead">DashBoard</a>:""}
            {Role === "DEVELOPER" ?<a href="/developers">DashBoard</a>:""}
      </div>
        {name ?
          <a href="/"><button className='py-2 px-4 rounded-2xl bg-[#bbbb8e] text-white' onClick={handleLogout}>Logout</button></a> :
          <a href="/login"><button className='py-2 px-4 rounded-2xl bg-[#bbbb8e] text-white' >Login</button></a>}
      </div>
    </div>
  )
}

export default Navbars