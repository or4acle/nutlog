import { getSnapshot } from '@/lib/repo';
import { lexicon } from '@/lib/lexicon';
export default async function Page(){const s=await getSnapshot();const media=s.media||[];return <><h1>gallery</h1>{media.length?<div className="grid">{media.map((m:any)=><a className="tile" key={m.id} href={`/nutlog/gallery/${m.id}/`} style={{display:'block',backgroundImage:`url('${m.thumbPath||''}')`,backgroundSize:'cover'}} aria-label={m.title}/>)}</div>:<div className="empty">{lexicon.empty.gallery}</div>}</>}
