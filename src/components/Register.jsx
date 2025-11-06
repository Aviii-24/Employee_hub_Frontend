import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
// You'll need to import Link from react-router-dom if you want to use it
// import { Link } from "react-router-dom"; 

function Register() {
  const navigate = useNavigate(); // ✅ initialize navigate

  const [registerForm,setRegisterForm] = useState({
    name:"",
    email:"",
    password:""
  })

  const inputHandler = (e)=>{
    const {name,value}= e.target
    setRegisterForm((olddata)=>({...olddata,[name]:value}))
  }

  const registerUser = (e)=>{
    e.preventDefault()
    axios.post("https://employee-hub-cgy3.onrender.com/register",{name:registerForm.name,email:registerForm.email,password:registerForm.password})
    .then((response)=>{
      console.log(response.data)
      alert("Registration Successful")
      reset()
      navigate("/login")
    })
    .catch((error)=>{
      console.log(error)
      alert("Already Exist")
    })
  }

  const reset = ()=>{
    setRegisterForm({
    name:"",
    email:"",
    password:""
    })
  }
  
  return (
    <>
      <div className="">
        {/* Full screen container for centering */}
        <div className="w-full h-screen flex justify-center items-center">
          {/* Registration Form Box - Same Dark Theme */}
          <div className="w-96 backdrop-blur-lg bg-opacity-80 rounded-lg shadow-lg p-5 bg-gray-900 text-white">
            <h2 className="text-2xl font-bold pb-5">Create Account</h2>
            <form  onSubmit={registerUser}>
              {/* Name Field */}
              <div className="mb-4">
                <label htmlFor="name" className="block mb-2 text-sm font-medium">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="bg-gray-100 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full py-2.5 px-4"
                  placeholder="Andrew Smith"
                  required
                  defaultValue=""
                  name="name"
                  value={registerForm.name}
                  onChange={inputHandler}
                />
              </div>

              {/* Email Field */}
              <div className="mb-4">
                <label htmlFor="email" className="block mb-2 text-sm font-medium">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="bg-gray-100 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full py-2.5 px-4"
                  placeholder="andrew@mail.com"
                  required
                  defaultValue=""
                  name="email"
                  value={registerForm.email}
                  onChange={inputHandler}
                />
              </div>

              {/* Password Field */}
              <div className="mb-4">
                <label htmlFor="password" className="block mb-2 text-sm font-medium">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  className="bg-gray-100 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full py-2.5 px-4"
                  placeholder="*********"
                  required
                  defaultValue=""
                  name="password"
                  value={registerForm.password}
                  onChange={inputHandler}
                />
              </div>

              {/* Submit Button and Login Link */}
              <div className="flex items-center justify-between mb-4 mt-6">
                <button
                  type="submit"
                  className="text-white bg-purple-600 hover:bg-purple-700 focus:ring-2 focus:ring-blue-300 font-medium rounded-lg text-sm py-2.5 px-5 w-full sm:w-auto"
                >
                  Register
                </button>
                <div className="flex items-center text-sm">
                  <p>Already registered?</p>
                  {/*
                    Replace the <p> tag with the Link component if using React Router:
                    <Link to="/login" className="underline ml-1">Login</Link>
                  */}
                  <Link to='/login' className="underline cursor-pointer ml-1">Login</Link>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Register;