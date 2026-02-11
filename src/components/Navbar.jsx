import React from 'react'
import {FaShoppingCart} from "react-icons/fa";
import { NavLink } from 'react-router-dom';
const Navbar = () => {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 supports-[backdrop-filter]:bg-slate-950/65 backdrop-blur-2xl border-b border-white/10 shadow-[0_20px_60px_rgba(2,6,23,0.55)] transition-all duration-300">
      <div className="flex flex-row justify-between items-center max-w-7xl mx-auto px-4 sm:px-8 h-20">
        <NavLink to="/" className="group">
          <div className="ml-2 sm:ml-5 flex items-center">
            <img 
              src='https://th.bing.com/th/id/OIP._CwaWTPAsWhsEAFKNn0PjgHaHa?w=175&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3' 
              className='h-12 w-12 rounded-2xl object-cover ring-1 ring-white/10 drop-shadow-xl group-hover:scale-110 transition-transform duration-300 ease-out'
              alt="Logo"
            />
          </div>
        </NavLink>

        <div className="flex items-center font-medium mr-2 sm:mr-5 space-x-6 sm:space-x-8 text-slate-100">
          <NavLink 
            to="/"
            className={({ isActive }) => 
              `cursor-pointer text-base sm:text-lg tracking-wide hover:text-emerald-300 transition-colors duration-200 ease-in-out ${isActive ? 'text-emerald-300' : 'text-slate-200/80'}`
            }
          >
            <p className="hover:translate-y-[-1px] transition-transform">Home</p>
          </NavLink>

          <NavLink to="/cart" className="relative group">
            <div className="text-2xl text-slate-100 group-hover:text-emerald-300 transition-colors duration-200 ease-in-out rounded-full p-2 bg-white/5 border border-white/10 shadow-inner group-hover:shadow-lg group-hover:-translate-y-0.5 transform duration-200">
              <FaShoppingCart />
            </div>
            {/* Optional: Add badge logic here later if needed */}
          </NavLink>
        </div>
      </div>
    </div>
  )
}

export default Navbar