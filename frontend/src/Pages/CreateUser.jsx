import React,{useState} from 'react'
import{createUser} from '../Api Services/UserApi'

function CreateUser() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        role: ""
      });
    
      const [message, setMessage] = useState("");

       const handleChange = (e) => {
          setForm({ ...form, [e.target.name]: e.target.value });
        };
      
        const handleSubmit = async (e) => {
            try {
                e.preventDefault();
                await createUser(form);
                setMessage("user created successfully");
                setForm({
                  name: "",
                  description: "",
                  deadline: "",
                  lead: ""
                });
                
            } catch (error) {
                console.log(error)
            }
        };
  return (
     <div className='flex justify-center'>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-lg border p-4 h-[400px]">
              <legend className="fieldset-legend">New User</legend>

              <label className="label">Name</label>
              <input name="name"
              type='text'
                placeholder="your Name"
                value={form.name}
                onChange={handleChange}
                required />
              <label className="label">Email</label>
              <input name="email"
              type='text'
                placeholder="your Email"
                value={form.email}
                onChange={handleChange}
                required />
              <label className="label">Password</label>
              <input name="password"
              type='password'
                placeholder="your Password"
                value={form.password}
                onChange={handleChange}
                required />
                 <select name="role" value={form.role} onChange={handleChange} required>
                <option value="">Select Role</option>
                <option value="LEAD">LEAD</option>
                <option value="DEVELOPER">DEVELOPER</option>
              </select>
              <button className="btn btn-neutral mt-4" type='submit' onClick={handleSubmit}>Create User</button>
            </fieldset>
{message && <p>{message}</p>}
          </div>
  )
}

export default CreateUser