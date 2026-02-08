import React,{createContext,useContext,useState} from 'react'

const AuthContext = createContext()

export const AuthProvider=({children})=>{
const [name,setName] = useState(window.localStorage.getItem('Name'))
const [role,setRole] = useState(window.localStorage.getItem('Role'))

const Login=(username,uRole)=>{
  localStorage.setItem("Name",username)
  localStorage.setItem("Role",uRole)
  setName(username)
  setRole(uRole)
}

const logout=()=>{
    localStorage.removeItem('Name');
    localStorage.removeItem('Role');
    setName(null);
    setRole(null)
}
    return(
       <AuthContext.Provider value={{Login,logout}}>
        {children}
       </AuthContext.Provider>
    )

}

export const useAuth = () => useContext(AuthContext);