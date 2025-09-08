import { useEffect, useState } from 'react'


export default function Filters({ onChange }){
const [q, setQ] = useState('')
const [category, setCategory] = useState('')
const [minPrice, setMin] = useState('')
const [maxPrice, setMax] = useState('')


useEffect(()=>{ onChange({ q, category, minPrice, maxPrice }) }, [q, category, minPrice, maxPrice])


return (
<div className="card mb-6 grid md:grid-cols-4 gap-4">
<div>
<label className="label">Search</label>
<input className="input" value={q} onChange={e=>setQ(e.target.value)} placeholder="name..." />
</div>
<div>
<label className="label">Category</label>
<select className="input" value={category} onChange={e=>setCategory(e.target.value)}>
<option value="">All</option>
<option>Electronics</option>
<option>Footwear</option>
<option>Clothing</option>
</select>
</div>
<div>
<label className="label">Min Price</label>
<input className="input" type="number" value={minPrice} onChange={e=>setMin(e.target.value)} placeholder="0" />
</div>
<div>
<label className="label">Max Price</label>
<input className="input" type="number" value={maxPrice} onChange={e=>setMax(e.target.value)} placeholder="9999" />
</div>
</div>
)
}