import { useEffect, useState } from "react";
import { getDocument,deleteDocument } from "../Api Services/DocApi";
import { FaTrash } from "react-icons/fa";

const DocumentList = ({ id }) => {
  const [docs, setDocs] = useState([]);
  const Role = window.localStorage.getItem('Role')
console.log(Role)

const getDocs=async()=>{
  try {
      const res = await getDocument(id)
      console.log(res.data.documents)
      setDocs(res.data.documents)
  } catch (error) {
      console.log(error)
  }
}
useEffect(() => {
  if (id) {
    getDocs();
  }
}, [id]);


const deleteDoc=async(id)=>{
  try {
    await deleteDocument(id)   
    setDocs((prev)=>prev.filter((d)=>d._id !== id))
    // if(Role === "ADMIN" && Role === "LEAD"){
    // }
  } catch (error) {
    console.log(error)
  }
}
  return (
    <div>
      <h5 className="text-center">Project Documents</h5>
    <div>
      {docs.length === 0 ? <p>No documents uploaded</p> :
      <ul className=" border-2 mt-2 p-2">
        {docs.map((doc) => (
          <li key={doc._id} className="flex gap-44 items-center">
            <a
              href={`http://localhost:5000/uploads/${doc.filename}`}
              target="_blank"
              rel="noreferrer"
            >
              {doc.filename}
            </a>
           {Role === "ADMIN" || Role === "LEAD" ? <FaTrash onClick={()=>deleteDoc(doc._id)}/>:""}
          </li>
       ) )}
      </ul>
      }
    </div>
    </div>
  );
};

export default DocumentList;
