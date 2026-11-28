import { getSnapshot } from '@/lib/repo';
export default async function Page(){const s=await getSnapshot();return <><h1>wrapped</h1><div className="card" style={{height:540,maxWidth:360,padding:24,margin:'auto'}}><p className="label">total</p><div className="data" style={{fontSize:72}}>{s.sessions.length}</div><p>or4acle</p></div></>}
