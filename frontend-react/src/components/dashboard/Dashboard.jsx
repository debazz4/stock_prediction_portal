import React, { useEffect } from 'react'
import axios from 'axios'
import axiosInstance from '../../axiosInstance'


const Dashboard = () => {
    useEffect(() => {
        const fetchProtectedData = async () => {
            try{
                const response = await axiosInstance.get("/protected_view/")

                console.log("Sucess: ", response.data)
            }catch(error){
                console.log("Erron fetching data:", error)
            }
        }
        fetchProtectedData();
    }, [])
  return (
    <div>Dashboard - Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore quo autem,
         assumenda illo rem neque corporis. Quam praesentium ipsam vel magni. Minima voluptatum 
         excepturi saepe explicabo est quis laudantium id.</div>
  )
}

export default Dashboard