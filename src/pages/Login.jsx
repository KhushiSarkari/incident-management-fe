import React, { useState } from 'react'
import { useNavigate } from 'react-router';
import { useDispatch } from 'react-redux'
import { setToken, setUser } from '../store/userReducer';

export default function Login() {
    const navigate = useNavigate();
    const dispatch = useDispatch()

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const loginUser = () => {
        setError('');
        if(!email || !password)
            setError('Email and password are required');
        else {
            fetch('http://localhost:3000/login', {
                method: "POST",
                body: JSON.stringify({
                    email,
                    password,
                }),
                headers: {
                    'Content-Type': 'application/json'
                }
            }).then(res => res.json()).then(data => {
                console.log(data);
                const token = data.token;
                const user = {
                    email: data.email,
                    firstName: data.firstName,
                    lastName: data.lastName,
                    role: data.role
                }
                dispatch(setToken(token));
                dispatch(setUser(user));
                navigate('/')
            }).catch(err => {
                console.error(err);
                setError("Error while loggin in. Please try again later")
            })
        }
    }

  return (
    <div className='container'>
        <h2>Login</h2>
        <div className="email">
            <label htmlFor="email">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div className="pwd">
            <label htmlFor="pwd">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <input type="submit" value="Login" onClick={loginUser} />
        {error && (<div>{error}</div>)}
    </div>
  )
}
