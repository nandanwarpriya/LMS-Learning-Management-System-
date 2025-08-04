import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

const SignUpForm = ({role}) =>{

    const location=useLocation();
    const isEdit = location.pathname.includes("editprofile");

    const existingData = isEdit ? JSON.parse(localStorage.getItem(role)) : null;

    const navigate = useNavigate();

    const[formData,setFormData]=useState({
        title:existingData?.title || "",
        firstName:existingData?.firstName || "",
        middleName:existingData?.middleName ||"",
        lastName:existingData?.lastName ||"",
        gender:existingData?.gender ||"",
        dob:existingData?.dob ||"",
        emailId:existingData?.emailId ||"",
        mobNo:existingData?.mobNo ||"",
        securityQuestion:existingData?.securityQuestion ||"",
        securityAnswer:existingData?.securityAnswer||"",
        experience:existingData?.experience||"",
        qualification:existingData?.qualification||"",
        password:"",
        confirmPassword:""      //only used in frontend
    });

    const[showPassword, setShowPassword]=useState(false);
    const[showConfirmPassword, setShowConfirmPassword]=useState(false);
    
    const handleChange = (e) => {
        setFormData({...formData,[e.target.name]:e.target.value});
    }

    const handleSubmit = async(e) =>{
        e.preventDefault();

        if(!isEdit && formData.password !== formData.confirmPassword){
            alert("Password do not match");
            return;
        }

        //Remove confirm password before sending it to database
        const{confirmPassword,...dataToSend} = formData;


        try{
            if(isEdit){
                const idField = role ==="admin" ? "adminId" : "teacherId";
                const updatedDataToSend = {
                    ...dataToSend,
                    [idField]:existingData[idField]};

                const response = await axios.put(`http://localhost:8080/${role}/${existingData[idField]}`,updatedDataToSend);
                alert("Profile updated Successfully");

                //update local storage with new updated values
                const updatedStored ={...existingData,...updatedDataToSend};
                localStorage.setItem(role,JSON.stringify(updatedStored));
                
                navigate(`/${role}dashboard/${role}profile`,{
                    state:{name:response.data.firstName}
                });

            }else{
                const response = await axios.post(`http://localhost:8080/${role}`,dataToSend);
                alert(`${role.toUpperCase()} registered successfully!`);

                //store new admin in local storage
                localStorage.setItem(role,JSON.stringify(response.data));

                navigate(`/${role}dashboard/${role}profile`,{state:{name:response.data.firstName}
                });
            }
            
        }catch(error){
            alert(isEdit ? "Profile update Failed" : "Registration Failed");
            console.error(error);
        }
    };

    return(
        <div className={`border-4 border-white shadow-pink-300 bg-transparent rounded-xl p-4 place-items-center ${isEdit? "mx-10": "mx-72"} mt-2`}>
            <h1 className="text-2xl font-extrabold text-pink-950 rounded-lg">
                {isEdit ? `Edit ${role.toUpperCase()} Profile` : `${role.toUpperCase()} Registration`}
            </h1>

            <form 
                className="bg-pink-100 border-4 border-pink-950 mx-6 my-3 rounded-xl px-20 py-5 space-y-3"
                onSubmit={handleSubmit}
            >
                <h2 className="text-pink-950 font-extrabold text-lg rounded-lg mb-2 text-center">- Personal Details - </h2>
                
                <select 
                    className="text-blue-950 text-lg w-full font-medium p-1 rounded-lg px-14"
                    name='title'
                    value={formData.title}
                    onChange={handleChange}
                >
                    <option className="font-bold rounded-lg px-14">Select Title</option>
                    <option className="font-bold rounded-lg px-14">MR</option>
                    <option className="font-bold rounded-lg px-14">MRS</option>
                    <option className="font-bold rounded-lg px-14">MISS</option>
                </select>

                <input 
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="text-blue-950 font-medium text-lg w-full rounded-lg px-14"
                    placeholder="First Name"
                    required
                />
                <input 
                    type="text"
                    name="middleName"
                    value={formData.middleName}
                    onChange={handleChange}
                    className="text-blue-950 font-medium text-lg w-full rounded-lg px-14"
                    placeholder="Middle Name"
                />
                <input 
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="text-blue-950 font-medium text-lg w-full rounded-lg px-14"
                    placeholder="Last Name"
                    required
                />
                
                <select 
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="text-blue-950 text-lg w-full font-medium p-1 rounded-lg px-14"
                >
                    <option className="font-bold rounded-lg px-14">Select Gender</option>
                    <option className="font-bold rounded-lg px-14">MALE</option>
                    <option className="font-bold rounded-lg px-14">FEMALE</option>
                    <option className="font-bold rounded-lg px-14">OTHER</option>
                </select>

                <input 
                    type="date"
                    name="dob"
                    value={formData.dob}
                    onChange={handleChange}
                    className="text-blue-950 font-medium text-lg w-full rounded-lg px-14"
                    placeholder="Date Of Birth"
                    required
                />
                
                <input 
                    type="email"
                    name="emailId"
                    value={formData.emailId}
                    onChange={handleChange}
                    className="text-blue-950 font-medium text-lg w-full rounded-lg px-14"
                    placeholder="Email ID"
                    required
                />

                <input 
                    type="tel"
                    pattern="[0-9]{10}"
                    name="mobNo"
                    value={formData.mobNo}
                    onChange={handleChange}
                    className="text-blue-950 font-medium text-lg w-full rounded-lg px-14"
                    placeholder="Mobile No"
                    required
                />
                {role==='teacher' && (
                    <>
                    <h2 className="text-pink-950 font-extrabold text-lg rounded-lg mb-2 text-center">- Educational Details -</h2>
                    <input 
                    type="text"
                    name="qualification"
                    value={formData.qualification}
                    onChange={handleChange}
                    className="text-blue-950 font-medium text-lg w-full rounded-lg px-14"
                    placeholder="Qualification"
                    required
                    />

                    <h2 className="text-pink-950 font-extrabold text-lg rounded-lg mb-2 text-center">-  Experience Details -</h2>
                    <input 
                    type="text"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    className="text-blue-950 font-medium text-lg w-full rounded-lg px-14"
                    placeholder="Experience (in Years)"
                    required
                    />
                    
                    </>
                )}

                <hr className="border-pink-950 border-1 rounded-lg"/>

                {role==='student'&& (
                    <>
                    <h2 className="text-pink-950 font-extrabold text-lg rounded-lg mb-2 text-center">- Domain Details -</h2>
                    <select className="text-blue-950 text-lg w-full font-medium p-1 rounded-lg px-14">
                        <option className="font-bold rounded-lg px-14">Select your Domain</option>
                        <option className="font-bold rounded-lg px-14">Full Stack Java Development</option>
                        <option className="font-bold rounded-lg px-14">Full stack Dot Net Development</option>
                        <option className="font-bold rounded-lg px-14">MEAN Stack Development</option>
                        <option className="font-bold rounded-lg px-14">MERN stack Development</option>
                        <option className="font-bold rounded-lg px-14">Cloud Computing</option>
                        <option className="font-bold rounded-lg px-14">Data Analytics</option>
                        <option className="font-bold rounded-lg px-14">Software Testing</option>
                    </select>
                    <hr className="border-pink-950 border-1 rounded-lg"/>
                    </>
                ) }
                <h2 className="text-pink-950 font-extrabold text-lg rounded-lg mb-2 text-center">- Security Details - </h2>
                {/*<input type="text" className="text-blue-950 font-medium text-lg w-full rounded-lg px-14" placeholder={`Enter your ${role==='student'? 'Enrollment No' : 'ID'}`}/>
                */}
                <select 
                    name="securityQuestion"
                    value={formData.securityQuestion}
                    onChange={handleChange}
                    className="text-blue-950 text-lg w-full font-medium p-1 rounded-lg px-14"
                >
                    <option className="font-bold rounded-lg px-14">Select Security Question</option>
                    <option className="font-bold rounded-lg px-14">What is your nick name?</option>
                    <option className="font-bold rounded-lg px-14">Which is your native place?</option>
                    <option className="font-bold rounded-lg px-14">What is your pet's name?</option>
                    <option className="font-bold rounded-lg px-14">what is your faviourite dish?</option>
                </select>

                <input 
                    type="text"
                    name="securityAnswer"
                    value={formData.securityAnswer}
                    onChange={handleChange}
                    className="text-blue-950 font-medium text-lg w-full rounded-lg px-14 p-1"
                    placeholder="Answer to security question"
                    required
                />

                {!isEdit && (
                    <>
                    <div className="relative w-full">
                        <input 
                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className="text-blue-950 font-medium text-lg w-full rounded-lg px-14 p-1"
                            placeholder="Enter your password"
                            required
                        />

                        <button type="button" 
                            className="absolute right-5 top-1/2 transform -translate-y-1/2 text-sm text-blue-800 font-bold"
                            onClick={() => setShowPassword(!showPassword)}>
                                {showPassword ? "Hide" : "Show"}
                        </button>
                    </div>
                    <div className="relative w-full">
                        <input 
                            type={showConfirmPassword ? "text" : "password"}
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            className="text-blue-950 font-medium text-lg w-full rounded-lg px-14"
                            placeholder="Re-enter your password"
                            required
                        />
                        <button type="button"
                            className="absolute right-5 top-1/2 transform -translate-y-1/2 text-sm text-blue-800 font-bold"
                            onClick={()=>{setShowConfirmPassword(!showConfirmPassword)}}
                        >
                            {showConfirmPassword ? "Hide" : "Show"}
                        </button>
                    </div>

                    </>
                )}

                
                <button type="submit" 
                    className="w-full bg-pink-800 text-white font-extrabold p-2 transition hover:bg-pink-950 text-xl rounded-lg">
                        {isEdit? "Update Profile" :"Submit"}</button>
                
            </form>

        </div>
    );
}
export default SignUpForm;