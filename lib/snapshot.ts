export type Snapshot = {
  version:number;generatedAt:string;sessions:any[];edges:any[];streaks:any[];consumption:any[];journal:any[];tags:any[];media:any[];links:any[];moodLogs:any[];
};

let snapshotPromise: Promise<Snapshot> | null = null;
export async function readSnapshot(): Promise<Snapshot> {
  if (!snapshotPromise) snapshotPromise = fetch('/nutlog/data/snapshot.json').then(r => r.json());
  return snapshotPromise;
}
