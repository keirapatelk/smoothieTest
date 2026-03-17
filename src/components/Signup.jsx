import React from 'react'
import { Link } from 'react-router-dom'
import { UserAuth } from "../context/AuthContext"
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Signup = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState("");

    const {session, signUpNewUser} = UserAuth();
    const navigate = useNavigate()

    const handleSignup = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            const result = await signUpNewUser(email, password)

            if(result.success){
                navigate('/dashboard')
            }
        } catch (error){
            setError("an error")
        } finally{
            setLoading(false)
        }
    }

    return (

        <div>
            <form onSubmit={handleSignup}>
                <h2>SIGN UP PAGEE</h2>
                <p>
                    alr have an acct? <Link to='/signin'>Sign in</Link>
                </p>
                <div className="flex flex-col py-4">
                    <input
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email"
                        className="p-3 mt-6"
                        type="email"
                        />
                    <input 
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder = "password"
                        className = "p-3 mt-6"
                        type = "password"
                    />
                    <button type="submit" disabled={loading} className="mt-6 w-full">Sign up rahh</button>
                    {error && <p> {error}</p>}
                </div>
            </form>
        </div>
    )
}

export default Signup