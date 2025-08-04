import { Link } from "react-router-dom";
const DashboardGrid = () =>{
    return(

        <div className="grid grid-rows-3 grid-cols-3 border-1 border-black rounded-lg">
                
                <Link className="bg-gray-50 place-items-center">
                    <img src="/admin_teacher.webp" alt="teacher" className="w-64 h-64"></img>
                    <h1 className="font-medium text-xl text-blue-700 w-full m-2 p-1 text-center rounded-xl">Teacher</h1>
                </Link>

                <Link className="bg-gray-50 place-items-center">
                    <img src="/admin_student.webp" alt="student" className="w-64 h-56"></img>
                    <h1 className="font-medium text-xl text-blue-700 w-full m-2 p-1 mt-10 text-center rounded-xl">Student</h1>
                </Link>

                <Link className="bg-gray-50 place-items-center">
                    <img src="/admin_officer.jpg" alt="officer" className="w-64 h-64"></img>
                    <h1 className="font-medium text-xl text-blue-700 w-full m-2 p-1 text-center rounded-xl">Officer</h1>
                </Link>

                <Link className="bg-gray-50 place-items-center">
                    <img src="/admin_courses.jpeg" alt="courses" className="w-64 h-64"></img>
                    <h1 className="font-medium text-xl text-blue-700 w-full m-2 p-1 text-center rounded-xl">Courses</h1>
                </Link>

                <Link className="bg-gray-50 place-items-center">
                    <img src="/admin_noticeboard.webp" alt="notice_board" className="w-64 h-64 p-9"></img>
                    <h1 className="font-medium text-xl text-blue-700 w-full m-2 p-1 text-center rounded-xl">Notice Board</h1>
                </Link>

                <Link className="bg-gray-50 place-items-center">
                    <img src="/admin_results.png" alt="results" className="w-64 h-64 "></img>
                    <h1 className="font-medium text-xl text-blue-700 w-full m-2 p-1 text-center rounded-xl">Results</h1>
                </Link>

                <Link className="bg-gray-50 place-items-center">
                    <img src="/admin_hr.avif" alt="hr" className="w-64 h-64 pb-8 pt-9"></img>
                    <h1 className="font-medium text-xl text-blue-700 w-full m-2 p-1 text-center rounded-xl">HR</h1>
                </Link>

                           
        </div>

    );
}
export default DashboardGrid;