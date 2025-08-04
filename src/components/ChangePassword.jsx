import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const ChangePassword = () => {


    const[showOldPassword,setShowOldPassword]=useState(false);
    const[showNewPassword,setShowNewPassword]=useState(false);
    const[showConfirmNewPassword,setShowConfirmNewPassword]=useState(false);
    
    const[formData,setFormData]=useState({
        oldPassword:"",
        newPassword:"",
        confirmNewPassword:""
    });
    const navigate=useNavigate();

    const handleChange = (e) =>{
        setFormData({...formData,[e.target.name]:e.target.value});
    };

    const handleSubmit = async(e) =>{
      e.preventDefault();

      if(formData.newPassword !== formData.confirmNewPassword){
        alert("New Password do not match!");
        return;
      }

      const storedAdmin = JSON.parse(localStorage.getItem("admin"));
      const adminId = storedAdmin?.id;

      try{
        await axios.post(`http://localhost:8080/admin/change-password/${adminId}`,{
            id:adminId,
            oldPassword:formData.oldPassword,
            newPassword:formData.newPassword
        });
        alert("Password updated Successfully!");
        navigate("/admindashboard/dashboardgrid")
      }catch(error){
        alert(error.response?.data || "password update failed");
      }
    };

    return(
        <div className="flex flex-col border-2 bg-gray-300 rounded-lg m-auto p-10 w-full shadow-black shadow-inner">
            <h1 className="text-blue-800 font-bold text-xl text-center m-auto">CHANGE PASSWORD</h1><br/>
            <form 
                className=" flex flex-col border-2 border-blue-950 w-full p-10 rounded-xl shadow-inner shadow-blue-600"
                onSubmit={handleSubmit}>
            <div className="relative w-full">
                <input 
                    name="oldPassword"
                    type={showOldPassword ? "text" : "password"}
                    value={formData.oldPassword}
                    onChange={handleChange}
                    className="font-bold p-2 m-2 w-full"
                    placeholder="Enter Old Password"
                    required
                />
                <button type="button"
                    className="absolute right-8 top-1/2 text-blue-800 text-sm font-bold transform -translate-y-1/2"
                    onClick={()=>setShowOldPassword(!showOldPassword)}
                >
                    {showOldPassword ? "Hide" : "Show"}
                </button>
            </div>

            <div className="relative w-full">
                <input 
                    name="newPassword"
                    type={showNewPassword ? "text" : "password"}
                    value={formData.newPassword}
                    onChange={handleChange}
                    className="font-bold p-2 m-2 w-full"
                    placeholder="Enter New Password"
                    required
                />
                <button type="button"
                    className="absolute right-8 top-1/2 text-blue-800 text-sm font-bold transform -translate-y-1/2"
                    onClick={()=>setShowNewPassword(!showNewPassword)}
                >
                    {showNewPassword ? "Hide" : "Show"}
                </button>
            </div>

            <div className="relative w-full">
                <input 
                    name="confirmNewPassword"
                    type={showConfirmNewPassword ? "text" : "password"}
                    value={formData.confirmNewPassword}
                    onChange={handleChange}
                    className="font-bold p-2 m-2 w-full"
                    placeholder="Re-enter New Password"
                    required
                />

                <button type="button"
                    className="absolute right-8 top-1/2 text-blue-800 text-sm font-bold transform -translate-y-1/2"
                    onClick={()=>setShowConfirmNewPassword(!showConfirmNewPassword)}
                >
                    {showConfirmNewPassword ? "Hide" : "Show"}
                </button>
            </div>

                <button
                    type="submit"
                    className="bg-pink-950 text-white p-2 m-2 w-full shadow-inner shadow-pink-500">Submit</button>

            </form>
        </div>
    );
}
export default ChangePassword;