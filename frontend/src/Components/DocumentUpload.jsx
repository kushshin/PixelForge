import React, { useState } from 'react'
import { docUpload } from '../Api Services/DocApi'
import { useNavigate } from 'react-router-dom';

function DocumentUpload({ projectId }) {
    const Role = window.localStorage.getItem("Role");

    if (Role !== "ADMIN" && Role !== "LEAD") {
        return null;
    }
    const [file, setFile] = useState(null);
    const [message, setMessage] = useState("");
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!file) {
            setMessage("Please select a file");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);
        formData.append("projectId", projectId);

        try {
            await docUpload(formData);

            setMessage("Document uploaded successfully");
            navigate('/adminDashBoard')
            setFile(null);
        } catch (err) {
            setMessage("Upload failed");
        }
    };

    return (
        <div>
            <h4 className='m-4 text-center'>Upload Project Document</h4>
            <form onSubmit={handleSubmit}>
                <input type="file" className="file-input file-input-accent" onChange={(e) => setFile(e.target.files[0])} required />
                <button type="submit" className='btn mt-2'>Upload</button>
            </form>

            {message && <p>{message}</p>}</div>
    )
}

export default DocumentUpload