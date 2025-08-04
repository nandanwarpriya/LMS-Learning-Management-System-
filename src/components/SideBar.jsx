import { Link} from "react-router-dom";
//import { useState,useEffect } from "react";
//import { useNavigate } from "react-router-dom";

const SideBar = ({role,name}) =>{

    //const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.clear();
        alert("You have been logged out successfully!");
    };

    return(
        <div className="flex flex-col bg-amber-50 border-2 p-2 w-full min-h-screen">
                <h2 className="font-bold text-xl text-center p-1 bg-red-50">Login As</h2>
                <h1 className="font-bold text-2xl text-green-700 text-center p-1 shadow-inner shadow-green-950 bg-green-200">{name}</h1>
                <h1 className="text-red-700 font-bold text-center p-1 bg-red-50">{role}</h1>
                <hr className="border-1 border-gray-500"/><br/>
                <div className="flex flex-col space-y-5 ">
                <Link to="dashboardgrid" className="font-bold text-2xl p-1 m-1 text-blue-800 ">Dashboard</Link>
                <Link to="adminprofile" className="font-bold text-2xl p-1 m-1 text-blue-800 ">View Profile</Link>
                <Link to="editprofile" className="font-bold text-2xl p-1 m-1 text-blue-800 ">Edit Profile</Link>
                <Link to="changepassword" className="font-bold text-2xl p-1 m-1 text-blue-800 ">Change Password</Link>
                <Link to="/" onClick={handleLogout} className="font-bold text-2xl p-1 m-1 text-blue-800 ">LogOut</Link>
                </div>
            </div>
    );
}

export default SideBar;