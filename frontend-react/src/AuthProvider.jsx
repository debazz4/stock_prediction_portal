
import React, {
    useState,
    useEffect,
    createContext
} from 'react'

import axiosInstance from './axiosInstance'

// Create authentication context
const AuthContext = createContext()

const AuthProvider = ({ children }) => {

    const [isLoggedIn, setIsLoggedIn] = useState(
        !!localStorage.getItem('access_token')
    )

    const [user, setUser] = useState(null)

    const [loadingUser, setLoadingUser] = useState(true)

    // Fetch authenticated user's information
    const fetchCurrentUser = async () => {
        try {
            const response = await axiosInstance.get('/auth/me/')

            console.log('Current user:', response.data)

            setUser(response.data)
            setIsLoggedIn(true)

            return true

        } catch (error) {
            console.error(
                'Unable to retrieve current user:',
                error.response?.data || error.message
            )

            if ([401, 403].includes(error.response?.status)) {
                localStorage.removeItem('access_token')
                localStorage.removeItem('refresh_token')

                setUser(null)
                setIsLoggedIn(false)
            }

            return false

        } finally {
            setLoadingUser(false)
        }
    }

    // Check existing login when application starts
    useEffect(() => {
        const initializeAuth = async () => {
            if (localStorage.getItem('access_token')) {
                await fetchCurrentUser()
            } else {
                setIsLoggedIn(false)
                setUser(null)
                setLoadingUser(false)
            }
        }

        initializeAuth()
    }, [])

    return (
        <AuthContext.Provider
            value={{
                isLoggedIn,
                setIsLoggedIn,
                user,
                setUser,
                fetchCurrentUser,
                loadingUser
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider
export { AuthContext }
