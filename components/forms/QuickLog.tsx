"use client";
import { useEffect, useState } from 'react';
import { lexicon } from '@/lib/lexicon';

export default function QuickLog(){
 const [open,setOpen]=useState(false); const [duration,setDuration]=useState(15); const [hard,setHard]=useState(3);
 useEffect(()=>{const k=(e:KeyboardEvent)=>{if((e.metaKey||e.ctrlKey)&&e.key.toLower==='k')setOpen(v=>!v)};window.addEventListener('keydown',k);return()=>window.removeEventListener('keydown',k)},[]);
 return <>{!open?<button className="button accent fab" onClick={()=>setOpen(true)}>{lexicon.came}</button>:<form className="sheet" onSubmit={(e)=>{e.preventDefault();setOpen(false);localStorage.setItem('nutlog-last-log',String(Date.now()))}}>
  <h2>{lexicon.came}</h2><div className="field"><label>{lexicon.howLong}</label><input type="range" min="1" max="60" value={duration} onChange={e=>setDuration(+e.target.value)}/><span className="data">{duration} min</span></div>
  <div className="field"><label>{lexicon.howHard}</label><input type="range" min="1" max="5" value={hard} onChange={e=>setHard(+e.target.value)}/><span className="data">{hard}</span></div>
  <div className="field"><label>{lexicon.moodBefore}</label><input type="number" min="1" max="5" defaultValue="3"/></div><div className="field"><label>{lexicon.moodAfter}</label><input type="number" min="1" max="5" defaultValue="4"/></div>
  <div className="field"><label>{lexicon.whatYouCameTo}</label><input type="url" placeholder="https://"/></div><div className="field"><label>note</label><textarea/></div>
  <button className="button accent" type="submit">{lexicon.logOne}</button><button className="button" type="button" onClick={()=>setOpen(false)}>close</button>
 </form>} </>
}
