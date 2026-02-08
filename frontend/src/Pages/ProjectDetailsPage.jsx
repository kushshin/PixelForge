import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { projectById } from '../Api Services/ProjectApi'
import DocumentUpload from '../Components/DocumentUpload'
import DocumentList from '../Components/DocumentList'

function ProjectDetailsPage() {
    const { id } = useParams()
    const Role = window.localStorage.getItem("Role");
    const [project, setProject] = useState([])

    const getProject = async () => {
        try {
            const res = await projectById(id)
            setProject(res.data.MyProject)
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        getProject()
    }, [id]);
    return (
        <div className='flex gap-4 m-10'>
            <div className="card bg-primary text-primary-content w-96">
                <div className="card-body">
                    <h2 className="card-title">{project.name}</h2>
                    <p>{project.description}</p>
                    <p>{new Date(project.deadline).toLocaleDateString()}</p>
                    <p>{project.status}</p>
                    <div className="card-actions justify-end">
                        {(Role === "ADMIN" || Role === "LEAD") && (
                            <DocumentUpload projectId={project._id} />
                        )}
                        <DocumentList id={project._id} />

                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProjectDetailsPage