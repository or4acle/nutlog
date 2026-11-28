import { getSnapshot } from '@/lib/repo';
export default async function Page(){const s=await getSnapshot();const counts=s.tags.map((t:any)=>[t.label,s.sessions.filter((x:any)=>x.tagIds.includes(t.id)).length]);return <><h1>stats</h1>{counts.map(([name,n]:any)=><div className="row" key={name}><span>{name}</span><span className="data" style={{marginLeft:'auto'}}>{n}</span></div>)}</>}
