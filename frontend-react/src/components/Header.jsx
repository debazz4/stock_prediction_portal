// import { useContext } from 'react'
// import logo from '../assets/images/logo.png'
// import Button from './Button'
// import { Link, useNavigate } from 'react-router-dom'
// import { AuthContext } from '../AuthProvider'

// const Header = () => {
//     const { isLoggedIn, setIsLoggedIn } = useContext(AuthContext)
//     const navigate = useNavigate();

//     const handleLogout = () => {
//         localStorage.removeItem('access_token')
//         localStorage.removeItem('refresh_token')
//         setIsLoggedIn(false)
//         console.log("Logout Successful.");
//         navigate('/login')
//     }
//   return (
//     <>
//         <nav className="bg-white border-slate-800 pt-2">
//             <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">

//                 <Link to="/" className="flex items-center">
//                     <img
//                         src={logo}
//                         alt="Stock Prediction Portal"
//                         className="h-30 w-auto"
//                     />
//                 </Link>

//                 <div className="flex items-center gap-3">
//                     {isLoggedIn ? (
//                         <>
//                             <Button text="Logout" className="login-button login-button:hover" onClick={handleLogout}/>
//                         </>
//                     ) : (
//                         <>
//                             <Button url="/login" text="Login" className="login-button login-button:hover" />
//                             <Button url="/register" text="Register" 
//                                 className="px-4 py-2 text-white rounded-lg
//                                 bg-green-600 hover:bg-green-700 transition"/>
//                         </>
//                     )}
//                 </div>

//             </div>
//         </nav>
//     </>
//   )
// }

// export default Header


import { useContext } from 'react'
import logo from '../assets/images/logo.png'
import Button from './Button'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../AuthProvider'

const Header = () => {
    const { isLoggedIn, setIsLoggedIn } = useContext(AuthContext)
    const navigate = useNavigate()

    const handleLogout = () => {
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')

        setIsLoggedIn(false)

        console.log('Logout Successful.')
        navigate('/login', { replace: true })
    }

    return (
        <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="h-20 flex items-center justify-between">

                    {/* Logo */}
                    <Link to="/" className="flex items-center">
                        <img
                            src={logo}
                            alt="Stock Prediction Portal"
                            className="h-14 w-auto object-contain"
                        />
                    </Link>

                    {/* Navigation */}
                    <div className="flex items-center gap-3">

                        {isLoggedIn ? (
                            <>
                                <Link
                                    to="/dashboard"
                                    className="hidden sm:inline-block text-sm font-medium text-slate-300 hover:text-green-400 transition"
                                >
                                    Dashboard
                                </Link>

                                <div className="hidden sm:block h-6 w-px bg-slate-700 mx-2" />

                                <div className="hidden sm:flex items-center gap-2">
                                    <div className="w-9 h-9 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400 font-bold">
                                        U
                                    </div>
                                    <span className="text-sm text-slate-300">
                                        Account
                                    </span>
                                </div>

                                <Button
                                    text="Logout"
                                    className="px-4 py-2 text-sm font-semibold text-green-400 border border-green-500 rounded-lg hover:bg-green-500 hover:text-slate-950 transition duration-200"
                                    onClick={handleLogout}
                                />
                            </>
                        ) : (
                            <>
                                <Button
                                    url="/login"
                                    text="Login"
                                    className="px-4 py-2 text-sm font-semibold text-green-400 border border-green-500 rounded-lg hover:bg-green-500 hover:text-slate-950 transition duration-200"
                                />

                                <Button
                                    url="/register"
                                    text="Register"
                                    className="px-4 py-2 text-sm font-semibold text-white bg-green-600 rounded-lg hover:bg-green-700 transition duration-200"
                                />
                            </>
                        )}

                    </div>
                </div>
            </nav>
        </header>
    )
}

export default Header
