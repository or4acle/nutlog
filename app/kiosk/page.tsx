import { getSnapshot } from '@/lib/repo';
export default async function Page(){const s=await getSnapshot();const today=s.sessions.filter((x:any)=>x.startedAt.startsWith(new Date().toISOString().slice(0,10))).length;return <><h1>kiosk</h1><div className="data" style={{fontSize:96,textAlign:'center'}}>{today}</div></>}
