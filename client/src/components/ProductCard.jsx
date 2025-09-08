import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import Quantity from './Quantity'


export default function ProductCard({ item }){
const { user, addToCart } = useAuth()
const [qty, setQty] = useState(1)


const handleAdd = async () => {
if(!user){
alert('Please login to add to cart')
return
}
await addToCart(item._id, qty)
}


return (
<div className="card">
<img src={item.imageUrl} alt={item.name} className="w-full h-48 object-cover rounded-xl mb-3" />
<div className="flex items-start justify-between gap-3">
<div>
<h3 className="font-semibold text-slate-800">{item.name}</h3>
<div className="text-sm text-slate-500">{item.category}</div>
</div>
<div className="font-bold">₹{item.price}</div>
</div>
<p className="text-sm text-slate-600 mt-2 line-clamp-2">{item.description}</p>
<div className="flex items-center justify-between mt-3">
<Quantity value={qty} onChange={setQty} />
<button className="btn btn-primary" onClick={handleAdd}>Add to cart</button>
</div>
</div>
)
}