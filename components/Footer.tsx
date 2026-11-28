import { getSnapshot } from '@/lib/repo';
export default async function Footer(){const s=await getSnapshot();return <footer className="foot"><span>or4acle</span><span className="data">{new Date(s.generatedAt).toLocaleDateString('en',{year:'numeric',month:'short',day:'numeric'})}</span></footer>}
