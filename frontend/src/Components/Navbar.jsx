import React from 'react'
import Cookie from 'js-cookie'


function Navbar() {
  const Name = window.localStorage.getItem('Name')
  const Role = window.localStorage.getItem('Role')



  const handleLogout = () => {
    Cookie.remove("Token");
    window.localStorage.clear("");
    navigate("/");
  }
  return (
    <div>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="flex-1">
          <a className="text-xl">PIXELFORGE NEXUS</a>
        </div>
        <div className="flex-none">
          <div className=' hidden md:flex tems-center gap-4 text-black'>
            <p>{Name}</p>
            {Role === "ADMIN" ?<a href="/AdminDashboard">DashBoard</a>:""}
            {Role === "LEAD" ?<a href="/lead">DashBoard</a>:""}
            {Role === "DEVELOPER" ?<a href="/developers">DashBoard</a>:""}
            {/* <a href="/">Projects </a> */}
            {/* <a href="/contact">Users</a> */}
            {Role ? <a href="/" onClick={handleLogout}>Logout</a> : ""}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar