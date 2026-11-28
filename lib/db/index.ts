import Dexie, { type EntityTable } from 'dexie';
import type { Session, Link, Media } from './types';

export class NutlogDB extends Dexie {
  sessions!: EntityTable<Session, 'id'>;
  edges!: EntityTable<{id:string;sessionId:string;at:string;holdS:number;note:string}, 'id'>;
  media!: EntityTable<Media, 'id'>;
  links!: EntityTable<Link, 'id'>;
  tags!: EntityTable<{id:string;slug:string;label:string;color:string}, 'id'>;
  streaks!: EntityTable<{id:string;startedOn:string;endedOn:string|null;targetDays:number;penalty:string;brokeAt:string|null;breakReason:string|null;active:boolean}, 'id'>;
  consumption!: EntityTable<{id:string;at:string;site:string;studio:string;category:string;minutes:number;rating:number;url:string}, 'id'>;
  journal!: EntityTable<{id:string;at:string;title:string;bodyMd:string;rating:number;frontmatter:string}, 'id'>;
  moodLogs!: EntityTable<{id:string;at:string;libido:number;energy:number;sleepH:number;exerciseMin:number;caffeineMg:number;note:string}, 'id'>;
  settings!: EntityTable<{key:string;value:unknown}, 'key'>;

  constructor() {
    super('nutlog');
    this.version(1).stores({
      sessions:'id,startedAt,*tagIds', edges:'id,sessionId,at', streaks:'id,startedOn,active',
      consumption:'id,at', journal:'id,at', tags:'id,slug,*tagIds',
      media:'id,addedAt,hash,favorite,*tagIds', links:'id,at,site,*tagIds', moodLogs:'id,at', settings:'key'
    });
  }
}

export const db = typeof window === 'undefined' ? null : new NutlogDB();
