import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'


export default function Header(){
const { user, cart, logout } = useAuth()
const cartCount = cart.reduce((a,c)=>a+c.quantity,0)
return (
<header className="bg-white border-b border-slate-200 sticky top-0 z-10">
<div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
<Link to="/" className="font-bold text-xl">MERN<span className="text-indigo-600">Shop</span></Link>
<nav className="flex gap-4 items-center">
<NavLink to="/" className="text-slate-700 hover:text-indigo-600">Home</NavLink>
<NavLink to="/cart" className="relative text-slate-700 hover:text-indigo-600">
Cart
{cartCount>0 && <span className="absolute -top-2 -right-3 badge">{cartCount}</span>}
</NavLink>
{user ? (
<>
<span className="text-slate-600">Hi, {user.name.split(' ')[0]}</span>
<button className="btn btn-outline" onClick={logout}>Logout</button>
</>
) : (
<>
<NavLink to="/login" className="btn btn-outline">Login</NavLink>
<NavLink to="/signup" className="btn btn-primary">Sign up</NavLink>
</>
)}
</nav>
</div>
</header>
)
}