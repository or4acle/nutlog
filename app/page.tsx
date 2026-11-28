import { getSnapshot } from '@/lib/repo';
import QuickLog from '@/components/forms/QuickLog';
import { lexicon } from '@/lib/lexicon';
export default async function Page(){const s=await getSnapshot();const count=s.sessions.length;const latest=[...s.sessions].sort((a:any,b:any)=>b.startedAt.localeCompare(a.startedAt))[0];return <><h1>{lexicon.home}</h1><p className="label">{lexicon.lastTime}</p><p className="data">{latest?new Date(latest.startedAt).toLocaleString('en'):lexicon.empty.history}</p><div className="card" style={{padding:16}}><span className="label">sessions</span><div className="data" style={{fontSize:48}}>{count}</div></div><QuickLog/></>}
