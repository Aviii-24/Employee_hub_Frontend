import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function EmployeeDashboard() {
    const navigate = useNavigate()
    const [employees,setEmployees] = useState([])

    useEffect(()=>{
    axios
    .get("https://employee-hub-cgy3.onrender.com/getAll")
    .then((response)=>{
        console.log(response.data)
        setEmployees(response.data)
    })
    .catch((error)=>{
        console.log(error)
    })
    },[employees,setEmployees])

    const deleteEmployee = (id)=>{
      axios.delete(`https://employee-hub-cgy3.onrender.com/delete?id=${id}`)
      .then((response)=>{
        if(response.data){
          alert("Deleted Sucessfully")
          const remaining_Emp =  employees.filter((emp)=>emp.id!=id)
          setEmployees(remaining_Emp)
        }else{
          alert("Invalid Data")
        }
      })
      .catch((error)=>{
        console.log(error)
        alert(error.message ||"Something Went Wrong")
      })
    }

    const showEmployee = (id)=>{
      navigate(`/employee-profile/${id}`)
    }
    
  return (
    <>
    <div>
       <div className="p-6" >
      <h1 className="text-2xl font-bold text-center mb-6 text-gray-900">
        Employee Dashboard
      </h1>

      {/* Styled container same as your login form card */}
      <div className="w-full max-w-4xl mx-auto backdrop-blur-lg bg-opacity-80 rounded-lg shadow-lg p-5 bg-gray-900 text-white">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border border-gray-700 rounded-lg">
            <thead className="bg-gray-800 text-gray-200 uppercase">
              <tr>
                <th className="px-4 py-3 border border-gray-700">#</th>
                <th className="px-4 py-3 border border-gray-700">ID</th>
                <th className="px-4 py-3 border border-gray-700">Name</th>
                <th className="px-4 py-3 border border-gray-700">Email</th>
                <th className="px-4 py-3 border border-gray-700">Password</th>
                <th colSpan={2} className="px-4 py-3 border border-gray-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp, index) => (
                <tr
                  key={emp.id}
                  className={`${
                    index % 2 === 0 ? "bg-gray-900" : "bg-gray-800"
                  } hover:bg-gray-700 transition-colors`}
                >
                  <td className="px-4 py-2 border border-gray-700">{index + 1}</td>
                  <td className="px-4 py-2 border border-gray-700">{emp.id}</td>
                  <td className="px-4 py-2 border border-gray-700">{emp.name}</td>
                  <td className="px-4 py-2 border border-gray-700">{emp.email}</td>
                  <td className="px-4 py-2 border border-gray-700">{emp.password}</td>
                  <td>
                    <button onClick={()=>{showEmployee(emp.id)}} className="text-white bg-purple-600 hover:bg-purple-700 focus:ring-2 focus:ring-blue-300 font-medium rounded-lg text-sm py-1 px-4" >
                      Show
                    </button>
                  </td>
                  <td>
                    <button onClick={()=>{deleteEmployee(emp.id)}} className="text-white bg-purple-600 hover:bg-purple-700 focus:ring-2 focus:ring-blue-300 font-medium rounded-lg text-sm py-1 px-5">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Purple styled button same as your login form */}
        <div className="flex justify-center mt-5">
          <button
            className="text-white bg-purple-600 hover:bg-purple-700 focus:ring-2 focus:ring-blue-300 font-medium rounded-lg text-sm py-2.5 px-5"
          >
            Refresh
          </button>
        </div>
      </div>
    </div>
    </div>
    </>
  )
}

export default EmployeeDashboard
