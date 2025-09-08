import { useAuth } from '../context/AuthContext'
import Quantity from '../components/Quantity'


export default function Cart(){
const { cart, updateCartQty, removeFromCart } = useAuth()
const total = cart.reduce((a,c)=>a + c.quantity * (c.item.price || 0), 0)


return (
<div>
<h2 className="text-2xl font-bold mb-4">Your cart</h2>
{cart.length === 0 ? (
<div className="card text-center text-slate-600">Your cart is empty.</div>
) : (
<div className="grid md:grid-cols-3 gap-4">
<div className="md:col-span-2 space-y-3">
{cart.map(({ item, quantity }) => (
<div key={item.id || item._id} className="card flex gap-4">
<img src={item.imageUrl} alt={item.name} className="w-24 h-24 object-cover rounded-xl" />
<div className="flex-1">
<div className="flex justify-between items-start">
<div>
<h3 className="font-semibold">{item.name}</h3>
<div className="text-sm text-slate-500">₹{item.price}</div>
</div>
<button className="text-red-600" onClick={()=>removeFromCart(item.id || item._id)}>Remove</button>
</div>
<div className="mt-2 flex items-center justify-between">
<Quantity value={quantity} onChange={(q)=>updateCartQty(item.id || item._id, q)} />
<div className="font-semibold">₹{item.price * quantity}</div>
</div>
</div>
</div>
))}
</div>
<div>
<div className="card">
<div className="flex justify-between mb-2">
<span className="text-slate-600">Subtotal</span>
<span className="font-semibold">₹{total}</span>
</div>
<button className="btn btn-primary w-full">Checkout</button>
</div>
</div>
</div>
)}
</div>
)
}