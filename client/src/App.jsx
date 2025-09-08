import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Cart from './pages/Cart'


export default function App(){
return (
<div className="min-h-screen bg-slate-50">
<Header />
<div className="max-w-6xl mx-auto px-4 py-6">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/login" element={<Login />} />
<Route path="/signup" element={<Signup />} />
<Route path="/cart" element={<Cart />} />
</Routes>
</div>
</div>
)
}