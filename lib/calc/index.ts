export function countsByDay(sessions: {startedAt:string}[], year: number) {
  const map = new Map<string, number>();
  for (const s of sessions) {
    const d = s.startedAt.slice(0,10);
    if (d.startsWith(String(year))) map.set(d,(map.get(d)||0)+1);
  }
  return map;
}
export function streakLength(days: string[]) {
  const sorted=[...new Set(days)].sort();
  let best=0,run=0,prev=0;
  for (const day of sorted) {
    const n=Date.parse(day);
    if (prev && n-prev===86400000) run++; else run=1;
    prev=n; best=Math.max(best,run);
  }
  return best;
}
