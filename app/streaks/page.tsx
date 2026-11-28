import { getSnapshot } from '@/lib/repo';
import { lexicon } from '@/lib/lexicon';
export default async function Page(){const s=await getSnapshot();return s.streaks?.length?<><h1>streaks</h1>{s.streaks.map((x:any)=><div className="row" key={x.id}><span>{x.startedOn}</span><span className="data" style={{marginLeft:'auto'}}>{x.targetDays} days</span></div>)}</>:<><h1>streaks</h1><div className="empty">{lexicon.empty.streaks}</div></>}
