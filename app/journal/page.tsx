import { getSnapshot } from '@/lib/repo';
import { lexicon } from '@/lib/lexicon';
export default async function Page(){const s=await getSnapshot();return s.journal?.length?<><h1>journal</h1>{s.journal.map((x:any)=><article className="card" style={{padding:16,marginBottom:8}} key={x.id}><h2>{x.title}</h2><p>{x.bodyMd}</p></article>)}</>:<><h1>journal</h1><div className="empty">{lexicon.empty.journal}</div></>}
