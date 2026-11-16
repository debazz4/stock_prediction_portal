import React, { useState } from 'react'
import axios from 'axios'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSpinner } from '@fortawesome/free-solid-svg-icons'


const Register = () => {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState({}) 
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleRegistration = async (e) => {
    e.preventDefault()
    setLoading(true)

    const userData =  {
      username, email, password, confirmPassword,
    }

    try{
      const response = await axios.post("http://127.0.0.1:8000/api/v1/register/", userData)
      console.log("Registration Successful.", response.data)
      console.log(userData)
      setError({})
      setSuccess(true)
    }catch(error){
      setError(error.response.data)
      console.error(
        'Registration error: ', error.response.data
      )
    }finally{
      setLoading(false)
    }
  }
  return (
    
<>
  <div className="w-full max-w-7xl mx-auto px-4 py-10">
    <div className="flex justify-center">
      <div className="w-full max-w-md">

        <h3 className="text-black text-center text-2xl font-bold mb-6">
          Create an Account
        </h3>

        <form onSubmit={handleRegistration} className="bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-lg">

          <input type="text"  name="username"  placeholder="Username"  
          className="w-full bg-slate-800 text-white placeholder-slate-400 
          border border-slate-700 rounded-lg px-4 py-3 mb-4 focus:outline-none 
          focus:border-green-500 focus:ring-1 focus:ring-green-500" 
          value={username} onChange={(e) => setUsername(e.target.value)} />
          <small className="text-red-500 text-xs mb-4 block">{error.username && <div>{error.username}</div>}</small>


          <input type="email"  name="email"  placeholder="Email address"  
          className="w-full bg-slate-800 text-white 
          placeholder-slate-400 border border-slate-700 
          rounded-lg px-4 py-3 mb-4 focus:outline-none 
          focus:border-green-500 focus:ring-1 focus:ring-green-500" 
          value={email} onChange={(e) => setEmail(e.target.value)}/>
          <small className="text-red-500 text-xs mb-4 block">{error.email && <div>{error.email}</div>}</small>

          <input type="password"  name="password"  placeholder="Set password"  
          className="w-full bg-slate-800 text-white placeholder-slate-400 
          border border-slate-700 rounded-lg px-4 py-3 mb-6 focus:outline-none 
          focus:border-green-500 focus:ring-1 focus:ring-green-500" 
          value={password} onChange={(e) => setPassword(e.target.value)}/>
          <small className="text-red-500 text-xs mb-4 block">{error.password && <div>{error.password}</div>}</small>

          <input type="password"  name="confirmPassword"  placeholder="Confirm password"  
          className="w-full bg-slate-800 text-white placeholder-slate-400 
          border border-slate-700 rounded-lg px-4 py-3 mb-6 focus:outline-none 
          focus:border-green-500 focus:ring-1 focus:ring-green-500" 
          value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}/>
          <small className="text-red-500 text-xs mb-4 block">{error.confirmPassword && <div>{error.confirmPassword}</div>}</small>

          {success && <p className="text-green-500 text-sm mb-4">Registration successful! Please check your email to verify your account.</p>}
          {loading ? (<button type="submit" 
          className="block w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200" disabled>
            <FontAwesomeIcon icon={faSpinner} spin style={{color: "#fff", fontSize: "1rem"}} />Please wait...
          </button>) : 
          <button type="submit"  
          className="block w-full bg-green-600 
          hover:bg-green-700 text-white font-semibold py-3 
          px-4 rounded-lg transition-colors duration-200" >
            Register
          </button> }

          <p className="text-slate-400 text-sm text-center mt-5">
            Already have an account?{" "}
            <a href="/login" className="text-green-400 hover:underline">
              Login
            </a>
          </p>

        </form>
      </div>
    </div>
  </div>
</>

  )
}

export default Register