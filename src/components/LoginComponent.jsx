import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const LoginComponent = ({role}) => {

    const[id,setId]=useState('');
    const[password,setPassword]=useState('');
    const[showPassword,setShowPassword]=useState(false);
    const navigate=useNavigate();


const validateCredentials = async(e) =>{
        e.preventDefault();
        if(role){
            const fieldMap={
                admin:"id",
                teacher:"teacherId",
                student:"enrollmentNo",
                hod:"hodId"
            };
            const payload={
                [fieldMap[role]]:id,
                password:password
            };
        try{
            const response = await axios.post(`http://localhost:8080/${role}/login`,payload);
            if(response.data){
                localStorage.setItem(role,JSON.stringify(response.data));    //to store logged user's info in local storage to display in viewprofile section
                alert("Welcome");

                if(role==="admin"){
                navigate("/admindashboard/dashboardGrid",{state:{name:response.data.firstName}});
                }
                else if(role==="teacher"){
                    navigate("/teacherdashboard",{state:{name:response.data.firstName}})
                }
                else{
                    alert(" you are clicking student / hod");
                }
            }
            else{
                alert('Invalid Credentials');
                setId('');
                setPassword('');
            }
        }catch(error){
            console.error("Login failed:",error);
            alert("Login failed");
            setId('');
            setPassword('');
        }
    }else
        {
        alert("Login failed... Enter Valid Credentials");
        setId('');
        setPassword('');
    }
    
};


    return(
        <div className=" place-items-center justify-center border-4 border-white bg-gray-400 rounded-xl shadow-black shadow-inner m-2 mx-auto max-w-md p-3">
            <h2 className="font-extrabold text-center text-xl text-blue-950 mt-3 mb-6">{role.toUpperCase()} Login</h2>
            <form 
                className="space-y-4 place-items-center"
                onSubmit={validateCredentials}>
                <input 
                    type='text'
                    value={id}
                    className='border-4 shadow-xl rounded-xl border-white h-14 px-10 w-96  font-medium'
                    placeholder= { `Enter Your ${role === 'student' ? 'Enrollment No.' : 'ID'} ` }
                    required
                    onChange={(e)=>setId(e.target.value)}
                />
                <div className="relative w-full">
                <input 
                    type={showPassword ? "text" : "password"}
                    value={password}
                    className='border-4 border-white shadow-xl rounded-xl w-96 h-14 px-10 font-medium'
                    placeholder="Enter your Password"
                    required
                    onChange={(e)=>setPassword(e.target.value)}
                />
                <button type="button"
                className="absolute right-5 top-1/2 transform -translate-y-1/2 text-blue-800 text-sm font-bold"
                onClick={()=>setShowPassword(!showPassword)}
                >
                    {showPassword ? "Hide" :"Show"}
                </button>
                </div>

                <button 
                    type='submit' 
                    className=" w-full border-2 border-green-500 bg-green-600 shadow-inner shadow-white rounded-xl p-3 font-bold text-lg text-white hover:bg-red-700 transition">
                        Login
                </button>
                <h3>Not yet registered? <Link to={`/${role}-registration`} className="text-blue-700 font-bold transition hover:text-red-600 }"> Sign Up </Link>here!</h3>
            </form>
        </div>

    );
}
export default LoginComponent;