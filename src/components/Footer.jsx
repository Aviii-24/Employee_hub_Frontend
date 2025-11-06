import React from 'react'

function Footer() {
  return (
    <div>
       <footer className="bg-gradient-to-r from-[#0F172A] to-[#1E293B] text-gray-300 py-6 shadow-inner">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">

        {/* Left Side - Brand Name */}
        <h1 className="text-xl font-semibold text-white mb-3 md:mb-0">
          RazorpayX
        </h1>

        {/* Middle - Navigation Links */}
        <div className="flex space-x-6 mb-3 md:mb-0">
          <a href="#" className="hover:text-white transition duration-200">Home</a>
          <a href="#" className="hover:text-white transition duration-200">About</a>
          <a href="#" className="hover:text-white transition duration-200">Contact</a>
        </div>

        {/* Right Side - Copyright */}
        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} RazorpayX. All rights reserved.
        </p>
      </div>
    </footer>
    </div>
  )
}

export default Footer;
