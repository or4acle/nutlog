import { getSnapshot } from '@/lib/repo';
export default async function Page(){const s=await getSnapshot();return <><h1>calendar</h1><div className="card" style={{padding:24}}><p class="label">static fallback</p><div className="data">{s.sessions.length} sessions</div></div></>}
