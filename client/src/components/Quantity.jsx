
export default function Quantity({ value, onChange, min=1 }){
return (
<div className="inline-flex items-center rounded-xl border border-slate-300 overflow-hidden">
<button className="px-3 py-1" onClick={()=>onChange(Math.max(min, value-1))}>-</button>
<span className="px-3 py-1 border-x border-slate-300 min-w-[2.5rem] text-center">{value}</span>
<button className="px-3 py-1" onClick={()=>onChange(value+1)}>+</button>
</div>
)
}