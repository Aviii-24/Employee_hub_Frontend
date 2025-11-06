import React from 'react'
import { Link } from 'react-router-dom';

function WelcomeMenu() {
  return (
    <div>
      <header className="bg-gradient-to-r from-[#0F172A] to-[#1E293B] text-white shadow-lg">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Brand Name */}
        <h1 className="text-2xl font-bold tracking-wide cursor-pointer">
          RazorpayX
        </h1>

        {/* Right-side Buttons */}
        <div className="flex items-center space-x-6">
          <Link className="relative font-medium px-4 py-2 rounded-lg border border-transparent transition duration-300 hover:bg-white hover:text-[#0F172A] hover:border-white" to="/login">
            Login
          </Link>
          <Link to="/register" className="relative font-medium px-4 py-2 rounded-lg border border-transparent transition duration-300 hover:bg-white hover:text-[#0F172A] hover:border-white">
            Register
          </Link>
        </div>
      </div>
    </header>
    </div>
  )
}

export default WelcomeMenu;
