
import { Link } from 'react-router-dom'
import { LoginBox } from './LoginBox'
import React, { useState } from 'react'



const Navbar = () => {

  const[isOpen, setIsOpen]= useState(false)
  const checkLogin = ()=>{
  setIsOpen(true)
  }

  return (
    <>
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        
        {/* Logo / Brand */}
        <Link to="/">
          <h2 className="text-2xl font-bold text-green-600">Food.io</h2>
        </Link>

        {/* Navigation Links */}
        <ul className="flex space-x-6 text-gray-700 font-medium">
          <li>
            <Link to="/" className="hover:text-green-600 transition">Home</Link>
          </li>
          <li>
            <Link to="/my-recipes" className="hover:text-green-600 transition">My Recipe</Link>
          </li>
          <li>
            <Link to="/favourites" className="hover:text-green-600 transition">Favourites</Link>
          </li>
          <li onClick={checkLogin} className="hover:text-green-600 transition cursor-pointer">
            Login
          </li>
        </ul>
      </div>
    </header>
  {(isOpen) && <LoginBox onClose={()=>setIsOpen(false)}/>}
  </>
  )
}

export default Navbar


