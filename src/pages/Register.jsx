import React, { useState } from 'react'
import { useNavigate } from 'react-router';

export default function Register() {

    const navigate = useNavigate();

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('user');
    const [error, setError] = useState('');

    const registerUser = () => {
        setError('');
        if(!email || !password || !firstName || !lastName)
            setError('Email and password are required');
        if(!error) {

            fetch('http://localhost:3000/register', {
                method: "POST",
                body: JSON.stringify({
                    email,
                    password,
                    firstName,
                    lastName,
                    role
                }),
                headers: {
                    'Content-Type': 'application/json'
                }
            }).then(res => res.json()).then(data => {
                console.log(data);
                navigate('/login')
            }).catch(err => {
                console.error(err);
                setError("Error while registering. Please try again later")
            })
        }
    }
  return (
    <div className='container'>
        <h2>Register</h2>
        <div className="first-name">
            <label htmlFor="firstName">First Name</label>
            <input type="text" value={firstName} onChange={e => setFirstName(e.target.value)} />
        </div>
        <div className="last-name">
            <label htmlFor="lastName">Last Name</label>
            <input type="text" value={lastName} onChange={e => setLastName(e.target.value)} />
        </div>
        <div className="email">
            <label htmlFor="email">Email</label>
            <input type="text" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div className="pwd">
            <label htmlFor="pwd">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <div className="pwd">
            <label htmlFor="pwd">Role</label>
            <select name="role" id="" value={role} onChange={e => setRole(e.target.value)}>
                <option value="user">User</option>
                <option value="admin">Admin</option>
            </select>
        </div>
        <input type="submit" value="Register" onClick={registerUser} />
        {error && (<div>{error}</div>)}
    </div>
  )
}
