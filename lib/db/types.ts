import { z } from 'zod';

export const sessionSchema = z.object({id:z.string(),startedAt:z.string(),endedAt:z.string().nullable(),durationS:z.number(),edgesHeld:z.number(),heldIt:z.boolean(),intensity:z.number(),moodBefore:z.number(),moodAfter:z.number(),note:z.string(),mediaId:z.string().nullable(),tagIds:z.array(z.string()),source:z.string()});
export const linkSchema = z.object({id:z.string(),at:z.string(),url:z.string().url(),site:z.string(),title:z.string(),note:z.string(),sessionId:z.string().nullable(),mediaId:z.string().nullable(),tagIds:z.array(z.string()),dead:z.boolean()});
export const mediaSchema = z.object({id:z.string(),kind:z.enum(['clip','shot']),hash:z.string(),path:z.string().nullable(),blob:z.unknown().nullable(),thumbPath:z.string().nullable(),thumbBlob:z.unknown().nullable(),mime:z.string(),bytes:z.number(),width:z.number(),height:z.number(),durationS:z.number().nullable(),title:z.string(),notes:z.string(),manualLoads:z.number(),favorite:z.boolean(),externalUrl:z.string().nullable(),addedAt:z.string(),updatedAt:z.string(),tagIds:z.array(z.string()),published:z.boolean()});

export type Session = z.infer<typeof sessionSchema>;
export type Link = z.infer<typeof linkSchema>;
export type Media = z.infer<typeof mediaSchema>;
