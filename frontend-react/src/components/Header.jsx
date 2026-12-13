import { useContext } from 'react'
import logo from '../assets/images/logo.png'
import Button from './Button'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../AuthProvider'

const Header = () => {
    const { isLoggedIn, setIsLoggedIn } = useContext(AuthContext)
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        setIsLoggedIn(false)
        console.log("Logout Successful.");
        navigate('/login')
    }
  return (
    <>
        <nav className="bg-white border-slate-800 pt-2">
            <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">

                <Link to="/" className="flex items-center">
                    <img
                        src={logo}
                        alt="Stock Prediction Portal"
                        className="h-30 w-auto"
                    />
                </Link>

                <div className="flex items-center gap-3">
                    {isLoggedIn ? (
                        <>
                            <Button text="Logout" className="login-button login-button:hover" onClick={handleLogout}/>
                        </>
                    ) : (
                        <>
                            <Button url="/login" text="Login" className="login-button login-button:hover" />
                            <Button url="/register" text="Register" 
                                className="px-4 py-2 text-white rounded-lg
                                bg-green-600 hover:bg-green-700 transition"/>
                        </>
                    )}
                </div>

            </div>
        </nav>
    </>
  )
}

export default Header