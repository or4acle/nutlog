import { getSnapshot } from '@/lib/repo';
export default async function Page(){const s=await getSnapshot();return <><h1>edging</h1><button className="button accent">start</button><p className="label">edges held</p><div className="data" style={{fontSize:48}}>0</div><p>Interval: 5 min · Target: 6</p></>}
