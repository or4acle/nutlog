import { getSnapshot } from '@/lib/repo';
export default async function Page(){const s=await getSnapshot();return <><h1>tags</h1><div className="grid">{s.tags.map((t:any)=><div className="card" style={{padding:16}} key={t.id}><strong>{t.label}</strong><div className="label">co-occurrence</div></div>)}</div></>}
