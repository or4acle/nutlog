export function formatDate(value:string) { return new Intl.DateTimeFormat('en',{month:'short',day:'numeric',year:'numeric'}).format(new Date(value)); }
export function formatBytes(bytes:number) { if (!bytes) return '0 b'; const units=['b','kb','mb','gb']; const i=Math.min(Math.floor(Math.log(bytes)/Math.log(1024)),3); return `${(bytes/1024**i).toFixed(i?1:0)} ${units[i]}`; }
export function formatDuration(seconds:number) { const m=Math.floor(seconds/60); const s=seconds%60; return `${m}:${String(s).padStart(2,'0')}`; }
