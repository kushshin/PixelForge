import React,{useState,useEffect} from 'react'
import { allProject } from '../Api Services/ProjectApi'
import { Link } from 'react-router-dom'


function DeveloperPage() {
  const[myProjects,setMyProjects] = useState([])
  // const[myProjects,setMyProjects] = useState([])
const userId = localStorage.getItem("userId")
  const getAllProjects = async () => {
     try {
       const res = await allProject()  
      //  console.log(res.data.MyProjects)
     const assignedProjects = res.data.MyProjects.filter((p) =>
        p.developers?.some(
          (dev) => dev === userId || dev?._id === userId
        )
      )
      setMyProjects(assignedProjects) 
     } catch (error) {
       console.log(error)
     }
   }

   useEffect(() => {
       getAllProjects()
     }, [])
     
  return (
    <div className='flex gap-4 m-10'>
       {myProjects.map((p) =>
            <div className="card bg-primary text-primary-content w-96">
              <div className="card-body">
                <h2 className="card-title">{p.name}</h2>
                <p>{p.description}</p>
                <p>{new Date(p.deadline).toLocaleDateString()}</p>
                <p>{p.status}</p>
                <Link to={`/projects/${p._id}`}>View project Details</Link>
              </div>
            </div>
          )}
    </div>
  )
}

export default DeveloperPage