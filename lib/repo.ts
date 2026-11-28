import 'server-only';
import snapshot from '../public/data/snapshot.json';

export async function getSnapshot() { return snapshot as any; }
export async function getSessions() { return (snapshot as any).sessions; }
export async function getLinks() { return (snapshot as any).links; }
export async function getMedia() { return (snapshot as any).media; }
export async function getTags() { return (snapshot as any).tags; }
