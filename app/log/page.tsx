import { getSessions } from '@/lib/repo';
import { lexicon } from '@/lib/lexicon';
export default async function Page(){const sessions=await getSessions();if(!sessions.length)return <div className="empty">{lexicon.empty.history}</div>;return <><h1>history</h1>{sessions.slice().reverse().map((s:any)=><div className="row" key={s.id}><a href={`/nutlog/log/${s.id}/`}>{new Date(s.startedAt).toLocaleDateString('en')}</a><span className="data" style={{marginLeft:'auto'}}>{s.durationS}s · {s.intensity}/5</span></div>)}</>}
