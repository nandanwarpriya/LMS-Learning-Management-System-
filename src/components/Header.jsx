//import react from "react";
import { Link } from "react-router-dom";

const Header = () => {
    return(
      <div className='border-solid-4 h-[11%] flex rounded-lg shadow-lg'>   
        
        {/* Logo */}
        <Link to="/" className='bg-white flex-wrap'>
          <img src='./lms-logo.avif' alt='lms' className='w-38 h-20'/>
        </Link>
      
        {/* Title */}  
        <div className='flex-1 bg-white text-blue-950 text-center font-extrabold p-6 text-2xl'>
          ONLINE STUDENT MANAGEMENT SYSTEM  
        </div>

        {/* Buttons */}
        <div className='flex-wrap bg-white text-center'>
          <button className='bg-green-500 m-3 p-3 font-bold flex-1'>About</button>
          <button className='bg-green-500 m-3 p-3 font-bold flex-1'>Contact</button>
        </div>
      </div>
      );
}
export default Header;