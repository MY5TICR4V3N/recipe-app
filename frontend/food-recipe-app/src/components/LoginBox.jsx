import React, { useState } from 'react'
import api from '../lib/axios'

export const LoginBox = ({ onClose }) => {
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")
  const [isSignUp,setIsSignUp]=useState(false)

  const handleBackdropClick = (e) => {
    // Close only if clicked outside the modal (on the backdrop)
    if (e.target.classList.contains('backdrop')) {
      onClose()
    }
  }
  const handleOnSubmit= async (e)=>{
    e.preventDefault()
    let endpoint=(isSignUp) ? "signUp" : "login"
    await api.post(`/${endpoint}`, { email, password })
    .then((res)=>{
        localStorage.setItem("token",res.data.token)
        localStorage.setItem("user",JSON.stringify(res.data.user))
        onClose()
    })
    .catch((err) => {
    console.error("Login/Signup failed:", err.response?.data?.error || err.message);
    alert(err.response?.data?.error || "Something went wrong");
    });

  }

  return (
    <div
      className="backdrop fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-xl font-bold"
        >
          ×
        </button>

        <h2 className="text-2xl font-bold mb-4 text-center text-green-600">Login</h2>

        <form className="flex flex-col gap-4" onSubmit={handleOnSubmit}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              id="email"
              onChange={(e)=>setEmail(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 border-gray-300"
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              id="password"
              onChange={(e)=>setPassword(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 border-gray-300"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            className="bg-green-600 text-white font-medium py-2 px-4 rounded-md hover:bg-green-700 transition"
          >
            {(isSignUp) ? "Sign Up" : "Login"}
          </button>
          <p onClick={()=>setIsSignUp(pre=>!pre)} className="hover:text-red-500 transition cursor-pointer">{(isSignUp) ? "Already have an account" : "Create new account"}</p>
            
        </form>
      </div>
    </div>
  )
}

