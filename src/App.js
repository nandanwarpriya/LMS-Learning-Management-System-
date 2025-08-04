import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import './index.css';
import Header from './components/Header';
import HomePage from './components/HomePage';
import LoginComponent from './components/LoginComponent';
import {useState } from 'react';
import SignUpForm from './components/SignUpForm';
import AdminDashboard from './components/AdminDashboard';
import AdminProfile from './components/AdminProfile';
import DashboardGrid from './components/DashboardGrid';
import ChangePassword from './components/ChangePassword';
import TeacherDashboard from './components/TeacherDashboard';


function App() {
  const[role,setRole]=useState('');

  const setRoleFunction =(roleid) =>{
    setRole(roleid);
  }
  
  
  
  return (
    <BrowserRouter>
    <div className='border-4 border-solid m-1 h-full'>
      <Header/>

      <Routes>
        <Route path="/" element={<HomePage setRoleFunction={setRoleFunction}/>}/>
        <Route path="/login/:role" element={<LoginComponent role={role}/>}/>
        <Route path={`${role}-registration`} element={<SignUpForm role={role} isEdit={false} existingData={JSON.parse(localStorage.getItem(role))}/>}/>
        <Route path="/admindashboard" element={<AdminDashboard/>}>
          <Route path="dashboardgrid" element={<DashboardGrid/>}/>
          <Route path="adminprofile" element={<AdminProfile/>}/>
          <Route path="editprofile" element={<SignUpForm role="admin"/>}/>
          <Route path="changepassword" element={<ChangePassword/>}/>
        </Route>
        <Route path="/teacherdashboard" element={<TeacherDashboard/>}/>
      </Routes>
      

      <div className='place-items-center m-1 p-1'>
        <h6 className='text-blue-950'>Developed By: 
          <strong> Priya Nandanwar</strong></h6>
      </div>
    </div>
    </BrowserRouter>
    
  );
}

export default App;
