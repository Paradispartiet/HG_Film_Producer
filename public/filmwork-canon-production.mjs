// Original exercises for FilmMaker, not reconstructed scenes or dialogue from films.
import {normalizeScene, STORAGE_KEY} from "./filmwork-director-timeline.mjs";
import {restoreWorkspaceBackup} from "./filmwork-workspace-backup.mjs";
const rows={
 scenario_wives_1975:{film:"Hustruer",title:"Nøkkelen til møterommet",goal:"Undersøk taleturer, lytting og hvem som styrer en samtale. Spill inn replikkene med egne stemmer; prøv å endre rytmen.",lines:[["A","Skal vi bare vente her?",3,"wide"],["B","Vi kan begynne uten nøkkelen.",3,"B"],["A","Du sier alltid det samme.",3,"A"],["B","Da får du si hva du vil.",3,"wide"]]},
 scenario_hope_2019:{film:"Håp",title:"Brev på bordet",goal:"Prøv to versjoner av stillheten før svaret. Behold ordene og endre bare pausen og lytterens reaksjon.",lines:[["A","Jeg fant et brev til deg.",3,"wide"],["B","",4,"B"],["B","Legg det der litt.",3,"B"],["A","Det kan jeg gjøre.",3,"A"]]},
 scenario_uno_2004:{film:"Uno",title:"Den tomme benken",goal:"Undersøk avstand mellom to personer. Bytt mellom fellesbilde og nærbilde uten å endre replikkene.",lines:[["A","Er plassen ledig?",3,"wide"],["B","Den er det nå.",3,"B"],["A","Jeg kan gå et annet sted.",3,"A"],["B","Nei, sitt her.",3,"wide"]]},
 scenario_hunger_1966:{film:"Sult",title:"Mynten i vinduskarmen",goal:"La blikk og gjenstand bære en tanke. Prøv å skjule gjenstanden eller holde kameraet på den som ser.",lines:[["A","",3,"A"],["B","Er dette ditt?",3,"wide"],["A","Jeg vet ikke.",3,"A"],["B","Du kan beholde den.",3,"B"]]},
 scenario_reprise_2006:{film:"Reprise",title:"Den andre avtalen",goal:"Ta opp scenen og prøv i klipperommet å åpne med siste utsagn. Sammenlign hvordan forventninger endres.",lines:[["A","Vi skulle møtes ved trappen.",3,"wide"],["B","Jeg tok feil dag.",3,"B"],["A","På kalenderen står det i morgen.",3,"A"],["B","Da er vi tidlig ute.",3,"wide"]]},
 scenario_cold_tracks_1962:{film:"Kalde spor",title:"Lyset i gangen",goal:"Bygg spenning ved å holde tilbake informasjon. Ta opp scenen, klipp om rekkefølgen og sammenlign når publikum får svar.",lines:[["A","Lyset står fortsatt på.",3,"wide"],["B","",3,"B"],["A","Jeg kan slå det av.",3,"A"],["B","Vent, jeg skrev en beskjed.",3,"B"]]}
};
export const CANON_STARTER_IDS=Object.freeze(Object.keys(rows));
export function canonStarter(id){
 if(typeof id!=="string"||!Object.hasOwn(rows,id))return null;
 const source=rows[id];
 const scene=normalizeScene({title:source.title,environment:id==="scenario_cold_tracks_1962"?2:1,blocking:"dialogue",light:0,A:{cast:"actor-01",costume:"navy"},B:{cast:"actor-02",costume:"olive"},lines:source.lines.map(([role,text,duration,camera])=>({role,text,duration,camera,gestureA:role==="A"?"none":"listen",gestureB:role==="B"?"none":"listen"}))});
 return {id,film:source.film,title:source.title,goal:source.goal,scene};
}
export function canonProjectBackup(id){
 const starter=canonStarter(id);
 if(!starter)throw Error("Ukjent kanonøvelse.");
 return JSON.stringify({format:"filmwork-project-recipes",version:1,title:starter.title,media:"excluded",screening:"requires-new-review",data:{[STORAGE_KEY]:JSON.stringify(starter.scene)}});
}
// Existing restore transaction stages namespaced scene data and publishes the new directory row last.
export async function createCanonProject({id,storage,models,locks,makeId}){
 const starter=canonStarter(id);
 if(!starter)throw Error("Ukjent kanonøvelse.");
 return restoreWorkspaceBackup({raw:canonProjectBackup(id),storage,models,locks,makeId,newTitle:starter.title});
}
