import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/HomePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import ApplyPage from './pages/ApplyPage.jsx'
import StudentHome from './pages/StudentHomePage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import EventsPage from './pages/EventsPage.jsx'
import DiscussionsPage from './pages/DiscussionsPage.jsx'
import ResourcesPage from './pages/ResourcesPage.jsx'
import ApplicantsPage from './pages/ApplicantsPage.jsx'
import ManageMembersPage from './pages/ManageMembersPage.jsx'
import AdminResourcesPage from './pages/AdminResourcesPage.jsx'
import AdminProjectsPage from './pages/AdminProjectsPage.jsx'
import AdminUploadsPage from './pages/AdminUploadsPage.jsx'
import DashboardLayout from './components/DashboardLayout.jsx'
import './App.css'

function App() {
  return (
    <>
      <div className='Website'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<LoginPage />} />
          <Route path='/apply' element={<ApplyPage />} />
          
          {/* Dashboard Shell */}
          <Route path='/dashboard' element={<DashboardLayout />}>
            <Route index element={<StudentHome />} />
            <Route path='profile' element={<ProfilePage />} />
            <Route path='projects' element={<ProjectsPage />} />
            <Route path='events' element={<EventsPage />} />
            <Route path='discussions' element={<DiscussionsPage />} />
            <Route path='resources' element={<ResourcesPage />} />
            <Route path='applicants' element={<ApplicantsPage />} />
            <Route path='members' element={<ManageMembersPage />} />
            <Route path='admin/resources' element={<AdminResourcesPage />} />
            <Route path='admin/projects' element={<AdminProjectsPage />} />
            <Route path='admin/uploads' element={<AdminUploadsPage />} />
          </Route>
        </Routes>
      </div>
    </>
  )
}

export default App



