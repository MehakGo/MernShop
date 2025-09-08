import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useState } from 'react'
import { validateEmail } from './validate'


export default function Login(){
const { login } = useAuth()
const nav = useNavigate()
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const [errors, setErrors] = useState({})


const handleSubmit = async (e) => {
e.preventDefault()
const errs = {}
if(!validateEmail(email)) errs.email = 'Please enter a valid email'
if(!password) errs.password = 'Password is required'
setErrors(errs)
if(Object.keys(errs).length) return
try {
await login(email, password)
nav('/')
} catch (e) {
alert(e.response?.data?.message || 'Invalid email or password')
}

}


return (
<div className="max-w-md mx-auto">
<h2 className="text-2xl font-bold mb-4">Login</h2>
<form onSubmit={handleSubmit} className="card space-y-4">
<div>
<label className="label">Email</label>
<input className="input" value={email} onChange={e=>setEmail(e.target.value)} />
{errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
</div>
<div>
<label className="label">Password</label>
<input type="password" className="input" value={password} onChange={e=>setPassword(e.target.value)} />
{errors.password && <p className="text-red-600 text-sm mt-1">{errors.password}</p>}
</div>
<button className="btn btn-primary w-full">Login</button>
<p className="text-sm text-center text-slate-600">Don’t have an account? <Link to="/signup" className="text-indigo-600">Sign up</Link></p>
</form>
</div>
)
}
