//import react from "react";
//import { useState } from "react";
import {Link } from "react-router-dom";
//import LoginComponent from "./LoginComponent";

const HomePage = ({setRoleFunction}) => {

  const clickHandler =(e)=>{
    const roleid = e.currentTarget.id;
    setRoleFunction(roleid);
  }
    return(
      <div>
      <div className='flex-1 bg-gray-200 border-solid-4 h-[8%] place-items-center p-3 rounded-lg shadow-lg'>
        <h2 className='font-extrabold text-2xl'>Login As</h2>
      </div>

      <div className='bg-gray-300 border-4 rounded-3xl shadow-inner shadow-black grid grid-cols-2 grid-rows-2 gap-4 p-4 mt-8 mr-96 ml-96 mb-10 h-[67%]'>
       
        {/* Admin */}
        <Link 
          to='/login/admin'
          id="admin"
          className="border-4 rounded-2xl shadow-lg m-auto p-3 text-center transform transition duration-100 hover:scale-110 hover:shadow-inner hover:shadow-blue-700 hover:bg-blue-100"
          onClick={clickHandler}
        >
          <img src="./admin-logo.png" alt="admin" className='w-32 h-32 mx-auto'/>
            <div className="border-4 rounded-lg m-auto p-2 font-extrabold text-white bg-green-800 transform transition duration-100 hover:scale-105 hover:bg-red-800">
              ADMIN
            </div>
        </Link>
    
        {/* HOD */}
        <Link 
          to="/login/hod"
          id="hod"
          className="justify-items-center border-4 rounded-2xl shadow-lg m-auto p-3 transform transition duration-100 hover:scale-110 hover:shadow-inner hover:shadow-blue-700 hover:bg-blue-100"
          onClick={clickHandler}
        >
          <img src="./hod-logo.webp" alt="HOD" className='w-32 h-32 mx-auto'/>
            <div className="border-4 rounded-lg m-auto p-2 pr-10 pl-10 bg-green-800 text-white font-extrabold tranform transition duration-100 hover:scale-105 hover:bg-red-800">
              HOD
            </div>
        </Link>

        {/* Teacher */}
        <Link 
          to='/login/teacher'
          id="teacher"
          className="justify-items-center border-4 rounded-2xl shadow-lg m-auto p-3 transform transition duration-100 hover:scale-110 hover:shadow-inner hover:shadow-blue-700 hover:bg-blue-100"
          onClick={clickHandler}
        >
          <img src="./teacher-logo.webp" alt="teacher" className='w-32 h-32 mx-auto'/>
            <div className="border-4 rounded-lg m-auto p-2 pl-6 pr-6 bg-green-800 text-white font-extrabold tranform transition duration-100 hover:scale-105 hover:bg-red-800">
              TEACHER
            </div>
        </Link>
          
        {/* Student */}
        <Link 
          to='/login/student'
          id="student"
          className="justify-items-center border-4 rounded-2xl shadow-lg m-auto p-3 transform transition duration-100 hover:scale-110 hover:shadow-inner hover:shadow-blue-700 hover:bg-blue-100"
          onClick={clickHandler}
        >
          <img src="./student-logo.webp" alt="student" className='w-32 h-32 mx-auto'/>
          <div className="border-4 rounded-lg m-auto p-2 pl-6 pr-6 bg-green-800 text-white font-extrabold tranform transition duration-100 hover:scale-105 hover:bg-red-800">
            STUDENT
          </div>
        </Link>

      </div>
      </div>
    
    );
};
export default HomePage;