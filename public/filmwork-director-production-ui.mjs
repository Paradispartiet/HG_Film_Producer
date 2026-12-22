import {mountRevisionHistory} from "./filmwork-ai-revision-history-ui.mjs";
import {mountVariantReview} from "./filmwork-ai-variant-review-ui.mjs";
import {mountPreproduction} from "./filmwork-ai-preproduction-ui.mjs";
import {mountWorkspaceBackup} from "./filmwork-workspace-backup-ui.mjs";
import {openBrowserWorkspace,mountWorkspaceContext,mountWorkspaceDirectory,workspaceHref} from "./filmwork-isolated-workspace.mjs";
import {createProductionWriteGate} from "./filmwork-ai-production-write-gate.mjs";
import {createProductionIndex,readProductionSnapshot,mountProductionIndex} from "./filmwork-ai-production-index.mjs";
import {productionStatus} from "./filmwork-director-production.mjs";
const projectContext=openBrowserWorkspace(),projectStorage=projectContext.storage;
mountWorkspaceContext(projectContext);
mountWorkspaceDirectory({host:document.querySelector("main"),storage:window.localStorage,locks:navigator.locks,context:projectContext});
const el=id=>document.getElementById(id),deps={takes:window.FilmWorkTakes,editing:window.FilmWorkEditing,sound:window.FilmWorkSound,portfolio:window.FilmWorkPortfolio};
function refresh(){const s=productionStatus(projectStorage,deps);
 el("projectTitle").textContent=s.scene?.title||"Din neste film";
 el("projectSummary").textContent=s.takes.length+" lagrede opptak · "+s.directorTakes+" regiscener · "+s.duration.toFixed(1)+" sekunder på tidslinjen";
 el("sceneStatus").textContent=s.scene?s.scene.lines+" lagrede replikker":"Ingen lagret scene";
 el("editStatus").textContent=s.ownClips?s.ownClips+" egne klipp · "+s.duration.toFixed(1)+" s":s.takes.length?s.takes.length+" opptak klare for klipping":"Ingen egne opptak";
 el("soundStatus").textContent=s.hasMix?"Lydmiks lagret":"Standard lydmiks";
 el("cinemaStatus").textContent=s.screened?"Gjennomgått i kinoen":s.clips.length?"Klar for prøvevisning":"Ingen lagret tidslinje";
 el("filmCount").textContent="("+s.films+")";
 const next={director:["./director-studio.html",s.scene?"Fortsett regien":"Start regien"],editing:["./editing-room.html","Fortsett til klipperommet"],sound:["./editing-room.html?room=sound","Arbeid med lydmiksen"],cinema:["./editing-room.html?room=cinema","Vis og eksporter filmen"],review:["./editing-room.html","Kontroller prosjektet"]}[s.next];
 el("next").href=workspaceHref(next[0],projectContext.id);el("next").textContent=next[1]+" →";el("issues").hidden=!s.issues.length;el("issues").textContent=s.issues.length?"Noen lokale prosjektdata kunne ikke leses. Ingen data er endret.":"";
 window.FilmWorkProductionInfo=()=>s;
}
refresh();window.addEventListener("pageshow",refresh);window.addEventListener("storage",refresh);

mountPreproduction({host:document.querySelector("main"),context:projectContext,models:deps,locks:navigator.locks,directoryStorage:window.localStorage,link:href=>workspaceHref(href,projectContext.id)});
mountProductionIndex({host:document.querySelector("main"),link:href=>workspaceHref(href,projectContext.id),index:createProductionWriteGate(createProductionIndex({storage:projectStorage,makeId:()=>crypto.randomUUID(),readSnapshot:()=>readProductionSnapshot({storage:projectStorage,takesModel:deps.takes,editingModel:deps.editing,soundModel:deps.sound})}),navigator.locks)});

const comparisonView=mountVariantReview({host:document.querySelector("main"),context:projectContext,storage:window.localStorage,models:deps,locks:navigator.locks});
mountRevisionHistory({host:document.querySelector("main"),context:projectContext,storage:window.localStorage,onCompare:(a,b)=>comparisonView?.compareProjects(a,b)});
mountWorkspaceBackup({host:document.querySelector("main"),context:projectContext,models:deps,storage:window.localStorage,locks:navigator.locks});
