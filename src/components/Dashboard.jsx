import React from 'react'
import { UserAuth } from "../context/AuthContext"
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
    const { session, signOut } = UserAuth()
    const navigate = useNavigate()

    const handleSignOut = async(e) => {
        e.preventDefault()
        try {
            await signOut()
            navigate("/")
        } catch (error){
            console.error(error)
        }
    }

    return (
        <div>
            <h1>
                this is the dashboard and keira coded this herself
            </h1>
            <h2> welcome, {session?.user?.email} </h2>
            <div>
                <p 
                onClick={handleSignOut}
                className="hover:cursor-pointer border inline-block px-4 py-3 mt-4"> sign out </p>
            </div>
        </div>
    )
}

export default Dashboard