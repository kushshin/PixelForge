import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { allProject,assignProject } from '../Api Services/ProjectApi'
import{allUsers} from '../Api Services/UserApi'

function LeadPage() {
  const [leadProjects, setLeadProjects] = useState([])
  const [developers, setDevelopers] = useState([])
  const [selectedProject, setSelectedProject] = useState(null)
  const userId = localStorage.getItem("userId")
   const [selectedDev, setSelectedDev] = useState("");

  const getAllProjects = async () => {
    try {
      const res = await allProject()
      const myProjects = res.data.MyProjects.filter(
        (p) => p.lead?._id === userId || p.lead === userId
      )
      setLeadProjects(myProjects)
    } catch (error) {
      console.log(error)
    }
  }

  const getAllusers = async () => {
      try {
        const res = await allUsers()
        // console.log(res.data.allUsers)
        setDevelopers(res.data.allUsers.filter((l)=>l.role === "DEVELOPER"))
        
      } catch (error) {
        console.log(error)
      }
    }

  useEffect(() => {
    getAllProjects()
    getAllusers()
  }, [])

  const handleAssign = async () => {
    if (!selectedDev) return alert("Select a developer");

    await assignProject({
      projectId: selectedProject._id,
      developerId: selectedDev,
    });

    alert("Developer assigned successfully");

    setSelectedDev("");
    setSelectedProject(null);
    getAllProjects();
  };

  return (
    <div className="flex gap-4 m-10 flex-wrap">
      {leadProjects.map((p, index) => (
        <div key={p._id} className="card bg-primary text-primary-content w-96">
          <div className="card-body">
            <h2 className="card-title">Project {index + 1}</h2>
            <p>{p.name}</p>

            <button
              className="bg-base-200 w-[100px] rounded-md text-black"
              onClick={() => setSelectedProject(p)}
            >
              Assign Project
            </button>
          <Link to={`/projects/${p._id}`}>View project Details</Link>
          </div>
        </div>
      ))}

      {selectedProject && (
        <dialog open className="modal">
          <div className="modal-box text-black">
            <button
              className="btn btn-sm btn-circle absolute right-2 top-2"
              onClick={() => setSelectedProject(null)}
            >
              ✕
            </button>

            <h3 className="font-bold text-lg">{selectedProject.name}</h3>
            <p>{selectedProject.description}</p>
            <p>{new Date(selectedProject.deadline).toDateString()}</p>
            <p>Status: {selectedProject.status}</p>
             
          <select
              className="select select-bordered w-full mt-4"
              value={selectedDev}
              onChange={(e) => setSelectedDev(e.target.value)}
            >
              <option value="">Select Developer</option>
              {developers.map((dev) => (
                <option key={dev._id} value={dev._id}>
                  {dev.name}
                </option>
              ))}
            </select>
            <button className="btn btn-primary mt-4" onClick={handleAssign}>
              Assign To Developer
            </button>
          </div>
        </dialog>
      )}
    </div>
  )
}

export default LeadPage
