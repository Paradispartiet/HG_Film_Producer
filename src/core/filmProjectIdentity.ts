export const PROJECT_TITLE_LIMIT=120;
export const PROJECT_DESCRIPTION_LIMIT=2000;
export type ProjectIdentity={readonly title:string;readonly description:string};
export function parseProjectIdentity(value:unknown):ProjectIdentity|undefined{
 if(typeof value!=="object"||value===null||Array.isArray(value))return undefined;
 const v=value as Record<string,unknown>;
 if(typeof v.title!=="string"&&typeof v.description!=="string")return undefined;
 return {title:typeof v.title==="string"?v.title.replace(/[\r\n\t]+/g," ").slice(0,PROJECT_TITLE_LIMIT):"",description:typeof v.description==="string"?v.description.slice(0,PROJECT_DESCRIPTION_LIMIT):""};
}
export function projectDisplayTitle(project:{readonly identity?:ProjectIdentity}):string{
 return parseProjectIdentity(project.identity)?.title.trim()??"";
}
export function exportProjectIdentity(project:{readonly identity?:ProjectIdentity},includePrivateText:boolean):ProjectIdentity|undefined{
 return includePrivateText?parseProjectIdentity(project.identity):undefined;
}
