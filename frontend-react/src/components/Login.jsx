import React, { useState, useContext } from 'react'
import axios from 'axios'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSpinner } from '@fortawesome/free-solid-svg-icons'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../AuthProvider'
import Header from './Header'
import Footer from './Footer'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const {isLoggedIn, setIsLoggedIn, fetchCurrentUser } = useContext(AuthContext)

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)

    const userData =  {username, password}
    

    try{
      const response = await axios.post("http://127.0.0.1:8000/api/v1/token/", userData)
      localStorage.setItem('access_token', response.data.access)
      localStorage.setItem('refresh_token', response.data.refresh)

      console.log("Login Successful.")

      setIsLoggedIn(true)

      const userFetched = await fetchCurrentUser()
      if (userFetched) {
        navigate('/dashboard')
      } else {
        console.error('Unable to load user information.')
      }
    }catch(error){
      setError('Invalid username or password.')
      console.error(
        'Login error: ', error.response.data
      )
    }finally{
      setLoading(false)
    }
  }
  return (
         
  <>
    <Header />
    <div className="w-full max-w-7xl mx-auto px-4 py-10">
      <div className="flex justify-center">
        <div className="w-full max-w-md">

          <h3 className="text-black text-center text-2xl font-bold mb-6">
            Login to Your Portal
          </h3>

          <form onSubmit={handleLogin} className="bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-800 shadow-lg">

            <input type="text"  name="username"  placeholder="Username"  
            className="w-full bg-slate-800 text-white placeholder-slate-400 
            border border-slate-700 rounded-lg px-4 py-3 mb-4 focus:outline-none 
            focus:border-green-500 focus:ring-1 focus:ring-green-500" 
            value={username} onChange={(e) => setUsername(e.target.value)} />
           
            <input type="password"  name="password"  placeholder="Set password"  
            className="w-full bg-slate-800 text-white placeholder-slate-400 
            border border-slate-700 rounded-lg px-4 py-3 mb-6 focus:outline-none 
            focus:border-green-500 focus:ring-1 focus:ring-green-500" 
            value={password} onChange={(e) => setPassword(e.target.value)}/>
          
           {error && <small className="text-red-500 text-xs mb-4 block">{error}</small>}

            {loading ? (<button type="submit" 
            className="block w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200" disabled>
              <FontAwesomeIcon icon={faSpinner} spin style={{color: "#fff", fontSize: "1rem"}} />Logging in...
            </button>) : 
            <button type="submit"  
            className="block w-full bg-green-600 
            hover:bg-green-700 text-white font-semibold py-3 
            px-4 rounded-lg transition-colors duration-200" >
              Login
            </button> }

            <p className="text-slate-400 text-sm text-center mt-5">
              Don't have an account?{" "}
              <a href="/register" className="text-green-400 hover:underline">
                Register
              </a>
            </p>

          </form>
        </div>
      </div>
    </div>
    <Footer />
  </>
  )
}

export default Login