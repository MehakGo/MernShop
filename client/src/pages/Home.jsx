import { useEffect, useState } from 'react'
import api from '../api'
import Hero from '../components/Hero'
import Filters from '../components/Filters'
import ProductCard from '../components/ProductCard'


export default function Home(){
const [items, setItems] = useState([])
const [filters, setFilters] = useState({})


const fetchItems = async () => {
const params = Object.fromEntries(Object.entries(filters).filter(([,v])=>v!=='' && v!=null))
const { data } = await api.get('/items', { params })
setItems(data.data || [])

}


useEffect(()=>{ fetchItems() }, [JSON.stringify(filters)])


return (
<>
<Hero />
<Filters onChange={setFilters} />
{items.length === 0 ? (
<div className="text-center text-slate-500">No items match your filters.</div>
) : (
<div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
{items.map(it => <ProductCard key={it._id} item={it} />)}
</div>
)}
</>
)
}
