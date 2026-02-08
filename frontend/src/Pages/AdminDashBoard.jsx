import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom';
import { FaTrash } from "react-icons/fa";

import { MdDashboard } from "react-icons/md";
import { BsFilePost } from "react-icons/bs";
import { IoSettingsSharp } from "react-icons/io5";
import { IoIosCreate } from "react-icons/io";
import { allProject,createProject } from '../Api Services/ProjectApi';
import { allUsers,deleteUser } from '../Api Services/UserApi'
import CreateUser from './CreateUser';

function AdminDashBoard() {
  const [activeTab, setActiveTab] = useState("DashBoard")
  const [project, setProjects] = useState([])
  const [user, setUser] = useState([])

  const [form, setForm] = useState({
    name: "",
    description: "",
    deadline: "",
    lead: ""
  });

  const [leads, setLeads] = useState([]);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createProject(form);
    setMessage("Project created successfully");
    setForm({
      name: "",
      description: "",
      deadline: "",
      lead: ""
    });
  };


  const getAllProjects = async () => {
    try {
      const res = await allProject()
      // console.log(res.data)
      setProjects(res.data.MyProjects)
    } catch (error) {
      console.log(error)
    }
  }

  const getAllusers = async () => {
    try {
      const res = await allUsers()
      // console.log(res.data.allUsers)
      setUser(res.data.allUsers)
      setLeads(res.data.allUsers.filter((l)=>l.role === "LEAD"))
      
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    getAllProjects()
    getAllusers()
  }, [])

 const DeleteUser = async (id) => {
  try {
    await deleteUser(id);
    setUser((prev) => prev.filter((u) => u._id !== id));
  } catch (error) {
    console.log(error);
  }
};
  

  return (
    <div className='md:flex mx-8  gap-4 my-4 '>
      <div className=' w-full md:w-[250px] bg-base-100 rounded-2xl'>
        <div>
          <div className='  font-semibold text-center'>ADMIN</div>
          <ul className='flex flex-wrap justify-center gap-3 md:flex md:flex-col   m-4 p-2 md:m-8  md:gap-y-8 md:justify-start text-[12px] md:text-[15px]'>
            <li className={`flex items-center   justify-center p-1 md:gap-2 ${activeTab === "DashBoard" ? " rounded-lg bg-[#818147] text-white" : "text-gray-600"
              }`} onClick={() => setActiveTab("DashBoard")}><MdDashboard /><span >DashBoard</span></li>
            <li className={`flex items-center   justify-center p-1 md:gap-2 ${activeTab === "Projects" ? "rounded-lg bg-[#818147] text-white" : "text-gray-600"
              }`} onClick={() => setActiveTab("Projects")}><BsFilePost /><span>Projects</span></li>
            <li className={`flex items-center   justify-center  p-1 md:gap-2 ${activeTab === "Users" ? "rounded-lg bg-[#818147] text-white" : "text-gray-600"
              }`} onClick={() => setActiveTab("Users")}><IoIosCreate /><span>Users</span></li>
            <li className={`flex items-center justify-center  p-1 md:gap-2 ${activeTab === "createUser" ? "rounded-lg bg-[#818147] text-white" : "text-gray-600"
              }`} onClick={() => setActiveTab("createUser")}><IoSettingsSharp />createUser<span></span></li>
          </ul>
        </div>
      </div>
      <div className=' flex-1  bg-base-100 rounded-2xl ' >
        {/* right */}
        {activeTab === "DashBoard" && <div className=' pt-1 md:m-4 '>
          <div className='flex justify-center'>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-lg border p-4 h-[400px]">
              <legend className="fieldset-legend">New Project</legend>

              <label className="label">Name</label>
              <input name="name"
                placeholder="Project Name"
                value={form.name}
                onChange={handleChange}
                required />

              <textarea name="description" placeholder="Project Description"
                value={form.description} onChange={handleChange} required />

              <label className="label">Deadline</label>
              <input type="date"
                name="deadline"
                value={form.deadline}
                onChange={handleChange}
                required />

              <select name="lead" value={form.lead} onChange={handleChange} required>
                <option value="">Select Project Lead</option>
                {leads.map((lead) => (
                  <option key={lead._id} value={lead._id}>
                    {lead.name} ({lead.email})
                  </option>
                ))}
              </select>

              <button className="btn btn-neutral mt-4" type='submit' onClick={handleSubmit}>Create Project</button>
            </fieldset>
{message && <p>{message}</p>}
          </div>
        </div>}

        {activeTab === "Projects" && <div className=' pt-1 md:m-4 flex gap-4 flex-wrap'>
          {project.map((p) =>
            <div className="card bg-primary text-primary-content w-96">
              <div className="card-body">
                <h2 className="card-title">{p.name}</h2>
                <p>{p.description}</p>
                <p>{p.deadline}</p>
                <p>{p.status}</p>
       <Link to={`/projects/${p._id}`}>View Details</Link>     
              </div>
            </div>
          )}

          <div >
          </div>
        </div>}


        {activeTab === "Users" && <div className='bg-[#d8d8aa] text-white rounded-lg m-4 p-4'>
          <div className="overflow-x-auto">
            <table className="table">
              {/* head */}
              <thead>
                <tr>
                  <th>Sr No</th>
                  <th>Name</th>
                  <th>email</th>
                  <th>Role</th>
                  <th >Actions</th>
                </tr>
              </thead>
              {user.map((u, index) =>
                <tbody>
                  <tr>
                    <th>{index + 1}</th>
                    <td>
                      <div className="flex items-center gap-3">
                        <div>
                          <div className="font-bold">{u.name}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="">{u.email}</span>
                    </td>
                    <td>
                      <span className="">{u.role}</span>
                    </td>
                    <td>
                   <FaTrash onClick={()=>DeleteUser(u._id)}/>
                    </td>
                  </tr>
                </tbody>
              )}
            </table>
          </div>
        </div>}

        {activeTab === "createUser" && <CreateUser/>}

      </div>
    </div>
  )
}

export default AdminDashBoard