export const POSTER_PALETTES=["format","ink","paper","rust","ocean"] as const;
export const POSTER_TYPE=["sans","serif","mono"] as const;
export const POSTER_LAYOUTS=["bottom","center","top"] as const;
export const POSTER_MOTIFS=["geometry","horizon","rings","none"] as const;
export const MAX_POSTER_DATA_LENGTH=64000;
export const MAX_POSTER_INPUT_BYTES=8*1024*1024;
export type ProjectPoster={readonly palette:typeof POSTER_PALETTES[number];readonly typography:typeof POSTER_TYPE[number];readonly layout:typeof POSTER_LAYOUTS[number];readonly motif:typeof POSTER_MOTIFS[number];readonly image:string};
export const DEFAULT_POSTER:ProjectPoster={palette:"format",typography:"sans",layout:"bottom",motif:"geometry",image:""};
function pick<T extends string>(options:readonly T[],value:unknown,fallback:T):T{return options.find(v=>v===value)??fallback;}
export function validPosterImage(value:unknown):value is string{
 return typeof value==="string"&&value.length<=MAX_POSTER_DATA_LENGTH&&/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]*={0,2}$/.test(value);
}
export function parseProjectPoster(value:unknown):ProjectPoster|undefined{
 if(!value||typeof value!=="object"||Array.isArray(value))return undefined;
 const v=value as Record<string,unknown>;
 return {palette:pick(POSTER_PALETTES,v.palette,"format"),typography:pick(POSTER_TYPE,v.typography,"sans"),layout:pick(POSTER_LAYOUTS,v.layout,"bottom"),motif:pick(POSTER_MOTIFS,v.motif,"geometry"),image:validPosterImage(v.image)?v.image:""};
}
