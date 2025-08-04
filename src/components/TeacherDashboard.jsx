import { Outlet} from "react-router-dom";
import SideBar from "./SideBar";
import { useState,useEffect } from "react";

const TeacherDashboard = () =>{
    const [teacherName,setTeacherName]=useState("Teacher");
    
    useEffect(()=>{
        const storedTeacher = localStorage.getItem("teacher");
        if(storedTeacher){
            const parsedTeacher = JSON.parse(storedTeacher);
            setTeacherName(`${parsedTeacher.firstName}`);
        }
    },[]);
    return(
        <div className="grid grid-cols-[20%_80%] bg-green-50 border-2 m-5 h-full">
            <SideBar role='Teacher' name={teacherName}/>

            {/*Right side changes dynamically*/}
            <div className="p-4">
                <Outlet/>

            </div>
    </div>

    );
}
export default TeacherDashboard;