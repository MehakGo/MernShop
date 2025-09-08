import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useState } from 'react'
import { validateEmail, validatePassword, validateName } from './validate'


export default function Signup(){
const { signup } = useAuth()
const nav = useNavigate()
const [name, setName] = useState('')
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const [errors, setErrors] = useState({})


const handleSubmit = async (e) => {
e.preventDefault()
const errs = {}
if(!validateName(name)) errs.name = 'Name must be at least 2 characters'
if(!validateEmail(email)) errs.email = 'Please enter a valid email'
if(!validatePassword(password)) errs.password = 'Password must be 6+ characters'
setErrors(errs)
if(Object.keys(errs).length) return
try {
await signup(name, email, password)
nav('/')
} catch (e) {
alert(e.response?.data?.message || 'Sign up failed: email may already be used')
}

}


return (
<div className="max-w-md mx-auto">
<h2 className="text-2xl font-bold mb-4">Create account</h2>
<form onSubmit={handleSubmit} className="card space-y-4">
<div>
<label className="label">Full name</label>
<input className="input" value={name} onChange={e=>setName(e.target.value)} />
{errors.name && <p className="text-red-600 text-sm mt-1">{errors.name}</p>}
</div>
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
<button className="btn btn-primary w-full">Sign up</button>
<p className="text-sm text-center text-slate-600">Already have an account? <Link to="/login" className="text-indigo-600">Login</Link></p>
</form>
</div>
)
}
