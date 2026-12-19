const bases=['ALU-012-DRAWING','ALU-015-DRAFT','ALU-015-TEXT','ALU-011-FORMAT','ALU-CURRENT-WORK-ID'] as const;
export function creationRecordKey(base:string,scope:string):string {
 if(/^[a-zA-Z0-9_-]{1,50}$/.test(scope))return `${base}:${scope}`;
 let hash=2166136261;for(const letter of scope)hash=Math.imul(hash^letter.charCodeAt(0),16777619)>>>0;
 return `${base}:context-${hash.toString(36)}`;
}
/** Copy legacy single drafts once into their original explicit context. Never overwrite an empty saved draft. */
export function migrateCreationDrafts(records:Record<string,string[]>,activityIds:string[]):Record<string,string[]> {
 const selected=records['ALU-ACTIVITY']?.[0];
 const scope=selected&&activityIds.includes(selected)?selected:'free';
 const result={...records};
 for(const base of bases){const key=creationRecordKey(base,scope);if(result[key]===undefined&&records[base]!==undefined)result[key]=[...records[base]];delete result[base];}
 return result;
}
