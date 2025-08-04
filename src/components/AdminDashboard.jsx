import { Outlet} from "react-router-dom";
import SideBar from "./SideBar";
import { useState,useEffect } from "react";

const AdminDashboard = () =>{
    const [adminName,setAdminName]=useState("Admin");
    
    useEffect(()=>{
        const storedAdmin = localStorage.getItem("admin");
        if(storedAdmin){
            const parsedAdmin = JSON.parse(storedAdmin);
            setAdminName(`${parsedAdmin.firstName}`);
        }
    },[]);
    return(
        <div className="grid grid-cols-[20%_80%] bg-green-50 border-2 m-5 h-full">
            <SideBar role='Administrator' name={adminName}/>

            {/*Right side changes dynamically*/}
            <div className="p-4">
                <Outlet/>

            </div>
    </div>

    );
}
export default AdminDashboard;