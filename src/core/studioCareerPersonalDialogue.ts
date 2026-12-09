import type {CrewDiscipline} from "../domain/crew.js";
import type {ShootStrategySummary} from "./applyShootStrategy.js";
import type {AmbitionId} from "./studioCareerAmbitions.js";
export interface ProductionPerson{readonly id:string;readonly name:string;readonly role:CrewDiscipline|"actor";readonly ambition?:AmbitionId|undefined;readonly trust:number;readonly filmsTogether:number;}
export interface StrategyPerspective{readonly person:ProductionPerson;readonly concern:"craft"|"schedule";readonly change:number;readonly reaction:"supports"|"concerned"|"neutral";}
const speakerRoles:Readonly<Record<string,ProductionPerson["role"]>>={production_event_perfect_weather:"cinematography",production_event_equipment_failure:"cinematography",production_event_camera_breakthrough:"directing",production_event_actor_conflict:"actor",production_event_actor_improvisation:"directing"};
function byTrust(a:ProductionPerson,b:ProductionPerson){return a.trust-b.trust||(a.id<b.id?-1:a.id>b.id?1:0);}
export function choosePersonalSpeaker(eventId:string,people:readonly ProductionPerson[]):ProductionPerson|undefined{
 if(!Object.prototype.hasOwnProperty.call(speakerRoles,eventId))return undefined;
 return people.filter(person=>person.role===speakerRoles[eventId]).sort(byTrust)[0];
}
/** Contrasting professional concerns, using the actual strategy's marginal result.
 * Not a new trust award or a second production resolver.
 */
export function strategyPerspectives(people:readonly ProductionPerson[],summary:ShootStrategySummary):readonly StrategyPerspective[]{
 const result:StrategyPerspective[]=[];
 for(const concern of ["craft","schedule"] as const){
 const person=people.filter(p=>p.ambition===concern&&p.role!=="editing").sort(byTrust)[0];if(!person)continue;
 const change=concern==="craft"?summary.takeQualityDelta:summary.delayDaysDelta;
 const benefit=concern==="craft"?change:-change;
 result.push({person,concern,change,reaction:benefit>0?"supports":benefit<0?"concerned":"neutral"});
 }
 return result;
}
export const PERSONAL_DIALOGUE_COPY={
 nb:{history:"Tidligere samarbeid",trust:"Tillit ved produksjonsstart",films:"Filmer sammen",perspectives:"Samtale om opptaksplanen",craft:"Jeg vil beskytte kvaliteten på opptakene.",schedule:"Jeg vil unngå at opptaksplanen sklir ut.",supports:"Dette støtter mitt faglige mål.",concerned:"Dette går på bekostning av mitt faglige mål.",neutral:"Dette endrer ikke mitt mål direkte.",quality:"Endring i opptakskvalitet",delay:"Endring i forsinkelse (dager)",preview:"Forventet reaksjon på valgt strategi",confirmed:"Reaksjon på gjennomført strategi"},
 en:{history:"Previous collaboration",trust:"Trust at production start",films:"Films together",perspectives:"Discussion about the shooting plan",craft:"I want to protect the quality of the footage.",schedule:"I want to keep the shooting schedule on track.",supports:"This supports my professional objective.",concerned:"This comes at the expense of my professional objective.",neutral:"This does not directly change my objective.",quality:"Change in take quality",delay:"Change in delay (days)",preview:"Expected response to the chosen strategy",confirmed:"Response to the completed strategy"},
 fr:{history:"Collaboration précédente",trust:"Confiance au début de la production",films:"Films ensemble",perspectives:"Discussion sur le plan de tournage",craft:"Je veux préserver la qualité des prises.",schedule:"Je veux respecter le calendrier de tournage.",supports:"Cela favorise mon objectif professionnel.",concerned:"Cela compromet mon objectif professionnel.",neutral:"Cela ne modifie pas directement mon objectif.",quality:"Variation de la qualité des prises",delay:"Variation du retard (jours)",preview:"Réaction prévue à la stratégie choisie",confirmed:"Réaction à la stratégie réalisée"},
 pt:{history:"Colaboração anterior",trust:"Confiança no início da produção",films:"Filmes em conjunto",perspectives:"Conversa sobre o plano de rodagem",craft:"Quero proteger a qualidade das imagens.",schedule:"Quero evitar atrasos na rodagem.",supports:"Isto favorece o meu objetivo profissional.",concerned:"Isto prejudica o meu objetivo profissional.",neutral:"Isto não altera diretamente o meu objetivo.",quality:"Variação da qualidade das tomadas",delay:"Variação do atraso (dias)",preview:"Reação prevista à estratégia escolhida",confirmed:"Reação à estratégia realizada"}
} as const;
