import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './login.css'

const Login = () => {
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()

    const handleUsername = (e) => {
        setUsername(e.target.value)
    }

    const handlePassword = (e) => {
        setPassword(e.target.value)
        console.log(password);
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log("Login attempt:", { username, password })
        navigate('/loggedin')
    }

    return(
        <div className='Login-container'>
            <form onSubmit={handleSubmit}>
                <label>
                    Username
                </label>
                <input
                    name='username'
                    value={username}
                    type='text'
                    onChange={handleUsername}
                    placeholder="Enter your username"
                />
                <label>
                    Password
                </label>
                <input
                    name='password'
                    value={password}
                    type='password'
                    onChange={handlePassword}
                    placeholder="Enter your password"
                />
                <button type='submit'>
                    Login
                </button>
            </form>
        </div>
    )
}

export default Login;