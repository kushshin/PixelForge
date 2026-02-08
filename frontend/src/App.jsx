import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomeLayout from './Components/HomeLayout';
import LoginPage from './Pages/LoginPage';
import AdminDashBoard from './Pages/AdminDashBoard'
import LeadPage from './Pages/LeadPage'
import DeveloperPage from './Pages/DeveloperPage'
import './App.css'
import ProjectDetailsPage from './Pages/ProjectDetailsPage';

function App() {


  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<HomeLayout />} >
            <Route index element={<LoginPage />} />
            <Route path="/AdminDashboard" element={<AdminDashBoard />} />
            <Route path="/lead" element={<LeadPage />} />
            <Route path="/developers" element={<DeveloperPage />} />
            <Route path="/projects/:id" element={<ProjectDetailsPage />} />
          </Route>
        </Routes>
      </Router>
    </>
  )
}

export default App
