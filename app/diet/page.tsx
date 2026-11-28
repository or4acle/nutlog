import { getSnapshot } from '@/lib/repo';
export default async function Page(){const s=await getSnapshot();return <><h1>porn diet</h1>{s.consumption.length?s.consumption.map((x:any)=><div className="row" key={x.id}><span>{x.site}</span><span className="data" style={{marginLeft:'auto'}}>{x.minutes} min</span></div>):<div className="empty">Nothing logged. Log a site and minutes.</div>}</>}
