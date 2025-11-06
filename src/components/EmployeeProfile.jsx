import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom';

function EmployeeProfile(){
 const navigate = useNavigate(); // ✅ initialize navigate

 const {id} = useParams()
  const [employee,setEmployee] = useState({
    id :0,
    name:"",
    email:"",
    password:"",

  })

  const inputHandler = (e)=>{
    const {name,value}= e.target
    setEmployee((olddata)=>({...olddata,[name]:value}))
  }

  useEffect(()=>{
    axios.get(`https://employee-hub-cgy3.onrender.com/getById?id=${id}`)
    .then((response)=>{
        if(response.data){
            setEmployee(response.data)
        }
    })
    .catch((error)=>{
        console.log(error)
    }) 
  },[])

  const updateEmployee = (e)=>{
    e.preventDefault()
    axios.put("https://employee-hub-cgy3.onrender.com/update",{id:id,name:employee.name,email:employee.email,password:employee.password})
    .then((response)=>{
      console.log(response.data)
      alert("Updation Successful")
      reset()
      navigate("/dashboard")
    })
    .catch((error)=>{
      console.log(error)
      alert("Something went wrong")
    })
  }

  const reset = ()=>{
    setEmployee({
    id:0,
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
            <h2 className="text-2xl font-bold pb-5">Update Account</h2>
            <form  onSubmit={updateEmployee}>
                {/*id block*/}
                <div className="mb-4">
                <label htmlFor="name" className="block mb-2 text-sm font-medium">
                  Id
                </label>
                <input
                  type="number"
                  id="id"
                  className="bg-gray-100 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full py-2.5 px-4"
                  required
                  name="id"
                  value={id}
                  onChange={inputHandler}
                  readOnly
                />
              </div>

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
                  value={employee.name}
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
                  value={employee.email}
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
                  value={employee.password}
                  onChange={inputHandler}
                />
              </div>

              {/* Submit Button and Login Link */}
              <div className="flex items-center justify-between mb-4 mt-6">
                <button
                  type="submit"
                  className="text-white bg-purple-600 hover:bg-purple-700 focus:ring-2 focus:ring-blue-300 font-medium rounded-lg text-sm py-2.5 px-5 w-full sm:w-auto"
                >
                  Update
                </button>
               
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default EmployeeProfile
