import type {FilmWorkLanguage} from "../../core/filmWorkLanguage";
import type {FilmProject} from "../../core/filmPersonalProjects";
import {productionFormatGuidance} from "../../core/filmProductionFormatGuidance";
import {PRODUCTION_PLAN,productionSummary,toggleProductionTask,type ProductionTask} from "../../core/filmProjectProductionPlan";
const copy={
  "nb": {
    "title": "Min produksjonsplan",
    "intro": "Bruk listen til å planlegge og følge opp eget arbeid. Kryss av når du selv mener oppgaven er utført.",
    "progress": "Oppgaver markert ferdig",
    "current": "Valgt fase",
    "local": "Listen endrer ikke produksjonsfasen eller spillresultater. Fremdriften er selvrapportert og lagres lokalt.",
    "phases": [
      "Idé",
      "Research",
      "Planlegging",
      "Opptak / produksjon",
      "Etterarbeid",
      "Ferdigstilling"
    ],
    "tasks": [
      [
        "Formuler fortellingens premiss og hovedspørsmål.",
        "Velg målgruppe og ønsket publikumsopplevelse.",
        "Avgrens format, omfang og ambisjonsnivå."
      ],
      [
        "Studer relevante filmer og dokumenter hvilke grep du vil prøve.",
        "Undersøk tilgang til steder, deltakere eller materiale.",
        "Velg arbeidsmetode og vurder gjennomførbarhet."
      ],
      [
        "Lag opptaks- eller animasjonsplan med realistisk tidsbruk.",
        "Avklar roller, utstyr og kostnader.",
        "Avklar tillatelser, samtykker, rettigheter og sikkerhet."
      ],
      [
        "Prøv iscenesettelse, bilde og lyd før opptak eller animasjon.",
        "Sikre nødvendige bilder, lyd eller animasjonselementer.",
        "Organiser og sikkerhetskopier originalmaterialet."
      ],
      [
        "Sett sammen en første versjon og vurder fortellingen.",
        "Bearbeid lyd, bilde og klipperytme.",
        "Vis en prøveversjon og vurder tilbakemeldingene."
      ],
      [
        "Kontroller kreditering, rettigheter og tilgjengelighet.",
        "Eksporter og kontroller den ferdige visningsfilen.",
        "Arkiver prosjektfiler, originaler og nødvendig dokumentasjon."
      ]
    ]
  },
  "en": {
    "title": "My production plan",
    "intro": "Use the checklist to plan and track your own work. Mark tasks when you consider them complete.",
    "progress": "Tasks marked complete",
    "current": "Selected phase",
    "local": "The checklist does not change the production phase or game results. Progress is self-reported and stored locally.",
    "phases": [
      "Idea",
      "Research",
      "Planning",
      "Production",
      "Post-production",
      "Finishing"
    ],
    "tasks": [
      [
        "Define the premise and central question.",
        "Choose an audience and intended viewing experience.",
        "Define the format, scope and ambition."
      ],
      [
        "Study relevant films and identify techniques to try.",
        "Research access to locations, participants or materials.",
        "Choose a working method and assess feasibility."
      ],
      [
        "Create a realistic shooting or animation schedule.",
        "Clarify roles, equipment and costs.",
        "Check permissions, consent, rights and safety."
      ],
      [
        "Test staging, image and sound before filming or animation.",
        "Capture the necessary images, sounds or animation elements.",
        "Organise and back up original materials."
      ],
      [
        "Assemble a first version and evaluate the story.",
        "Refine sound, image and editing rhythm.",
        "Screen a rough version and consider feedback."
      ],
      [
        "Check credits, rights and accessibility.",
        "Export and check the final viewing file.",
        "Archive project files, originals and necessary documentation."
      ]
    ]
  },
  "fr": {
    "title": "Mon plan de production",
    "intro": "Utilisez cette liste pour planifier et suivre votre travail. Cochez les tâches lorsque vous les estimez terminées.",
    "progress": "Tâches marquées terminées",
    "current": "Phase choisie",
    "local": "La liste ne modifie ni la phase de production ni les résultats du jeu. Le suivi est personnel et enregistré localement.",
    "phases": [
      "Idée",
      "Recherche",
      "Préparation",
      "Production",
      "Postproduction",
      "Finalisation"
    ],
    "tasks": [
      [
        "Définissez le sujet et la question centrale.",
        "Choisissez le public et l’expérience souhaitée.",
        "Délimitez le format, l’ampleur et l’ambition."
      ],
      [
        "Étudiez des films pertinents et repérez les techniques à essayer.",
        "Étudiez l’accès aux lieux, participants ou matériaux.",
        "Choisissez une méthode et évaluez sa faisabilité."
      ],
      [
        "Préparez un calendrier réaliste de tournage ou d’animation.",
        "Précisez les rôles, le matériel et les coûts.",
        "Vérifiez autorisations, consentements, droits et sécurité."
      ],
      [
        "Testez la mise en scène, l’image et le son avant la production.",
        "Réalisez les images, sons ou éléments animés nécessaires.",
        "Organisez et sauvegardez les matériaux originaux."
      ],
      [
        "Assemblez une première version et évaluez le récit.",
        "Affinez le son, l’image et le rythme du montage.",
        "Montrez une version provisoire et examinez les retours."
      ],
      [
        "Vérifiez générique, droits et accessibilité.",
        "Exportez et vérifiez le fichier final de projection.",
        "Archivez les fichiers, originaux et documents nécessaires."
      ]
    ]
  },
  "pt": {
    "title": "O meu plano de produção",
    "intro": "Use a lista para planear e acompanhar o seu trabalho. Assinale as tarefas quando as considerar concluídas.",
    "progress": "Tarefas marcadas como concluídas",
    "current": "Fase selecionada",
    "local": "A lista não altera a fase de produção nem os resultados do jogo. O progresso é autorregistado e guardado localmente.",
    "phases": [
      "Ideia",
      "Investigação",
      "Planeamento",
      "Produção",
      "Pós-produção",
      "Finalização"
    ],
    "tasks": [
      [
        "Defina a premissa e a questão central.",
        "Escolha o público e a experiência pretendida.",
        "Delimite o formato, a dimensão e a ambição."
      ],
      [
        "Estude filmes relevantes e identifique técnicas a experimentar.",
        "Investigue o acesso a locais, participantes ou materiais.",
        "Escolha um método de trabalho e avalie a viabilidade."
      ],
      [
        "Crie um calendário realista de rodagem ou animação.",
        "Defina funções, equipamento e custos.",
        "Verifique autorizações, consentimentos, direitos e segurança."
      ],
      [
        "Teste a encenação, imagem e som antes da produção.",
        "Capte as imagens, sons ou elementos de animação necessários.",
        "Organize e faça cópias de segurança dos materiais originais."
      ],
      [
        "Monte uma primeira versão e avalie a narrativa.",
        "Aperfeiçoe o som, a imagem e o ritmo da montagem.",
        "Mostre uma versão provisória e avalie os comentários."
      ],
      [
        "Verifique créditos, direitos e acessibilidade.",
        "Exporte e verifique o ficheiro final de exibição.",
        "Arquive os ficheiros, originais e documentação necessária."
      ]
    ]
  }
} as const;
const milestoneCopy={
  "nb": {
    "milestones": "Fullførte milepæler",
    "next": "Første uferdige fase",
    "all": "Alle planoppgaver er markert ferdig",
    "complete": "Markert ferdig",
    "started": "Påbegynt",
    "pending": "Ikke påbegynt",
    "heading": "Prosjektets milepæler"
  },
  "en": {
    "milestones": "Completed milestones",
    "next": "First unfinished phase",
    "all": "All planning tasks are marked complete",
    "complete": "Marked complete",
    "started": "Started",
    "pending": "Not started",
    "heading": "Project milestones"
  },
  "fr": {
    "milestones": "Jalons terminés",
    "next": "Première phase inachevée",
    "all": "Toutes les tâches du plan sont marquées terminées",
    "complete": "Marqué terminé",
    "started": "En cours",
    "pending": "Non commencé",
    "heading": "Jalons du projet"
  },
  "pt": {
    "milestones": "Marcos concluídos",
    "next": "Primeira fase por concluir",
    "all": "Todas as tarefas do plano estão assinaladas como concluídas",
    "complete": "Assinalado como concluído",
    "started": "Iniciado",
    "pending": "Não iniciado",
    "heading": "Marcos do projeto"
  }
} as const;
export function productionPlanExportLines(project:FilmProject,language:FilmWorkLanguage):string[]{
 const t=copy[language],m=milestoneCopy[language],s=productionSummary(project);
 const next=s.nextPhase?t.phases[PRODUCTION_PLAN.findIndex(row=>row.phase===s.nextPhase)]:null;
 return ["",t.title,t.local,s.completed+"/"+s.total+" · "+t.progress,s.milestones+"/"+s.milestoneTotal+" · "+m.milestones,next?m.next+": "+next:m.all,...PRODUCTION_PLAN.flatMap((row,i)=>[t.phases[i]??row.phase,productionFormatGuidance(language,project.format,row.phase),...row.tasks.map((id,j)=>(project.productionTasks?.includes(id)?"[x] ":"[ ] ")+(t.tasks[i]?.[j]??id))])];
}
export function FilmProjectProductionPlan({project,language,onChange}:{readonly project:FilmProject;readonly language:FilmWorkLanguage;readonly onChange:(tasks:readonly ProductionTask[])=>void}){
 const t=copy[language],m=milestoneCopy[language],s=productionSummary(project),progress=s.phases,done=s.completed,total=s.total;
 const next=s.nextPhase?t.phases[PRODUCTION_PLAN.findIndex(row=>row.phase===s.nextPhase)]:null;
 return <section className="film-capstone film-project-production-plan" data-production-format={project.format}><h3>{t.title}</h3><p>{t.intro}</p>
 <p role="status">{done}/{total} · {t.progress}</p><progress value={done} max={total} aria-label={t.progress}/>
 <h4>{m.heading}</h4><p data-production-milestones="true">{s.milestones}/{s.milestoneTotal} · {m.milestones}</p>
 <p data-next-production-phase={s.nextPhase??"complete"}>{next?m.next+": "+next:m.all}</p>
 <div className="film-academy-journey-grid">{progress.map((row,i)=><article key={row.phase} data-production-milestone={row.phase} data-milestone-status={row.status}><strong>{t.phases[i]}</strong><span>{row.completed}/{row.total} · {m[row.status]}</span></article>)}</div>
 {PRODUCTION_PLAN.map((row,i)=><details key={row.phase} data-production-phase={row.phase} open={project.phase===row.phase||undefined}>
 <summary>{t.phases[i]} · {progress[i]?.completed}/{row.tasks.length}{project.phase===row.phase?" · "+t.current:""}</summary>
 <p data-format-guidance={row.phase}>{productionFormatGuidance(language,project.format,row.phase)}</p>
 {row.tasks.map((id,j)=><label className="capstone-check" key={id}><input type="checkbox" data-production-task={id} checked={project.productionTasks?.includes(id)===true} onChange={e=>onChange(toggleProductionTask(project,id,e.target.checked))}/>{t.tasks[i]?.[j]}</label>)}
 </details>)}
 <p className="film-workshop-notice">{t.local}</p></section>;
}
