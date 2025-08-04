import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const AdminProfile = () =>{

const[admin,setAdmin]=useState(null);

useEffect( () => {
    const storedAdmin = localStorage.getItem("admin");
    if(storedAdmin){
        setAdmin(JSON.parse(storedAdmin));
    }
},[]);

    return(
        <div className=" flex flex-col p-10 bg-white text-center justify-center m-auto space-y-1">
            <div className="flex bg-slate-200 shadow-inner shadow-blue-950 ">
                <h1 className="text-blue-800 font-bold text-2xl p-2 m-2">PROFILE INFORMATION</h1>
            </div>
            <div className="flex bg-green-100 shadow-inner shadow-green-300">
                <h1 className="text-2xl font-extrabold p-2 m-2 text-blue-800 text-start">ID <strong className="text-orange-400 ml-24">{admin?.id}</strong> </h1>
            </div>
            <div className="flex bg-green-100 shadow-inner shadow-green-300">
                <h1 className="text-lg font-bold p-2 m-2 text-blue-800 text-start">NAME <strong className="text-orange-400 ml-16">{admin?.title} {admin?.firstName} {admin?.middleName} {admin?.lastName} </strong></h1>
            </div>
            <div className="flex bg-green-100 shadow-inner shadow-green-300">
                <h1 className="text-lg font-bold p-2 m-2 text-blue-800 text-start">EMAIL <strong className="text-orange-400 ml-16">{admin?.emailId} </strong></h1>
            </div>
            <div className="flex bg-green-100 shadow-inner shadow-green-300">
                <h1 className="text-lg font-bold p-2 m-2 text-blue-800 text-start">Mob No <strong className="text-orange-400 ml-12"> {admin?.mobNo} </strong></h1>
            </div>
            <div className="flex bg-green-100 shadow-inner shadow-green-300">
                <h1 className="text-lg font-bold p-2 m-2 text-blue-800 text-start">Gender <strong className="text-orange-400 ml-14"> {admin?.gender} </strong></h1>
            </div>
            <div className="flex bg-green-100 shadow-inner shadow-green-300">
                <h1 className="text-lg font-bold p-2 m-2 text-blue-800 text-start">Date of Birth <strong className="text-orange-400 ml-2">{admin?.dob}</strong></h1>
            </div>
            
            <br/>
            <Link to="/admindashboard/editprofile" className="bg-green-500 font-bold text-2xl p-2 border-2 shadow-inner shadow-green-950 transform transition duration-100 hover:p-3 hover:shadow-2xl hover:bg-red-600  rounded ">Edit Profile</Link>
        </div>
    );
}

export default AdminProfile;