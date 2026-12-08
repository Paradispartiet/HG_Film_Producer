import type {FilmWorkLanguage} from "../../core/filmWorkLanguage";
import type {FilmProject,InspirationFilm} from "../../core/filmPersonalProjects";
import type {WorkshopArea} from "../../core/filmWorkshopLearning";
import {projectPracticeRows,toggleProjectPractice} from "../../core/filmProjectPractice";
const copy={
  "nb": {
    "title": "Mine praktiske filmøvelser",
    "intro": "Prøv teknikkene i ditt eget prosjekt. Start gjerne med anbefalte øvelser.",
    "recommended": "Anbefalt",
    "done": "Jeg har prøvd øvelsen",
    "progress": "Selvrapporterte øvelser",
    "sources": "Relevante filmverksteder",
    "open": "Åpne verksted",
    "reflect": "Sammenlign resultatene og noter hva du vil beholde eller endre i avslutningsprosjektet.",
    "local": "Øvelsene utføres utenfor appen. Dette er din egen arbeidslogg, ikke en faglig vurdering.",
    "formats": {
      "short": "Bruk en scene på 20–60 sekunder med én tydelig handling.",
      "feature": "Velg en kort scene som endrer publikums forståelse av en karakter.",
      "documentary": "Bruk en observasjon eller et intervju. Innhent samtykke og bevar den faktiske betydningen.",
      "animation": "Bruk et storyboard eller en animatikk med én figur eller gjenstand."
    },
    "tasks": {
      "camera": [
        "Utsnitt og lys",
        "Lag to varianter av samme handling med ulike utsnitt og lysretninger. Hold resten likt. Sammenlign blikkretning og stemning."
      ],
      "editing": [
        "Rytme og klipping",
        "Klipp de samme bildene i to versjoner. Endre klippelengde eller rekkefølge. Sammenlign tempo, forståelse og mening."
      ],
      "sound": [
        "Lydens perspektiv",
        "Bruk samme bilde med nær lyd og deretter miljølyd. Sammenlign nærhet og spenning. Bruk egen eller tillatt lyd."
      ],
      "animation": [
        "Timing og bevegelse",
        "Lag en animatikk med samme start- og sluttposisjon, men to tidsforløp. Sammenlign tyngde, intensjon og lesbarhet."
      ],
      "research": [
        "Fra idé til opptaksplan",
        "Undersøk to måter å realisere scenen på. Vurder tid, tilgang, tillatelser og sikkerhet. Velg løsningen som støtter fortellingen."
      ]
    }
  },
  "en": {
    "title": "My practical filmmaking exercises",
    "intro": "Try the techniques in your own project. Start with recommended exercises.",
    "recommended": "Recommended",
    "done": "I tried this exercise",
    "progress": "Self-reported exercises",
    "sources": "Relevant film workshops",
    "open": "Open workshop",
    "reflect": "Compare the results and record what to keep or change in your capstone.",
    "local": "Exercises happen outside the app. This is a personal work log, not an assessment.",
    "formats": {
      "short": "Use a 20–60 second scene with one clear action.",
      "feature": "Choose a short scene that changes the audience's understanding of a character.",
      "documentary": "Use an observation or interview. Obtain consent and preserve factual meaning.",
      "animation": "Use a storyboard or animatic with one character or object."
    },
    "tasks": {
      "camera": [
        "Framing and lighting",
        "Make two versions of the same action with different framing and light direction. Keep other variables stable. Compare visual emphasis and mood."
      ],
      "editing": [
        "Rhythm and editing",
        "Edit the same shots into two versions. Change shot length or order. Compare pace, clarity and meaning."
      ],
      "sound": [
        "Sound perspective",
        "Use the same image with close sound and then ambient sound. Compare intimacy and tension. Use your own or permitted audio."
      ],
      "animation": [
        "Timing and movement",
        "Make an animatic with identical start and end positions but two timings. Compare weight, intention and readability."
      ],
      "research": [
        "From idea to shooting plan",
        "Research two ways to realize the scene. Consider time, access, permissions and safety. Choose the approach that serves the story."
      ]
    }
  },
  "fr": {
    "title": "Mes exercices pratiques de cinéma",
    "intro": "Essayez ces techniques dans votre projet. Commencez par les exercices recommandés.",
    "recommended": "Recommandé",
    "done": "J’ai essayé cet exercice",
    "progress": "Exercices autodéclarés",
    "sources": "Ateliers pertinents",
    "open": "Ouvrir l’atelier",
    "reflect": "Comparez les résultats et notez ce que vous garderiez ou modifieriez dans votre projet de synthèse.",
    "local": "Les exercices se font hors de l’application. Ce suivi personnel n’est pas une évaluation.",
    "formats": {
      "short": "Utilisez une scène de 20 à 60 secondes avec une action claire.",
      "feature": "Choisissez une scène courte qui modifie la compréhension d’un personnage.",
      "documentary": "Utilisez une observation ou un entretien. Obtenez le consentement et préservez le sens factuel.",
      "animation": "Utilisez un storyboard ou une animatique avec un personnage ou un objet."
    },
    "tasks": {
      "camera": [
        "Cadrage et éclairage",
        "Réalisez deux versions de la même action avec des cadrages et des directions de lumière différents. Comparez l’attention visuelle et l’ambiance."
      ],
      "editing": [
        "Rythme et montage",
        "Montez les mêmes plans en deux versions. Modifiez durée ou ordre. Comparez rythme, clarté et sens."
      ],
      "sound": [
        "Perspective sonore",
        "Associez la même image à des sons proches puis ambiants. Comparez intimité et tension. Utilisez des sons personnels ou autorisés."
      ],
      "animation": [
        "Timing et mouvement",
        "Créez une animatique avec les mêmes positions initiale et finale mais deux rythmes. Comparez poids, intention et lisibilité."
      ],
      "research": [
        "De l’idée au plan de tournage",
        "Étudiez deux façons de réaliser la scène. Évaluez temps, accès, autorisations et sécurité. Choisissez l’approche au service du récit."
      ]
    }
  },
  "pt": {
    "title": "Os meus exercícios práticos de cinema",
    "intro": "Experimente as técnicas no seu projeto. Comece pelos exercícios recomendados.",
    "recommended": "Recomendado",
    "done": "Experimentei este exercício",
    "progress": "Exercícios autodeclarados",
    "sources": "Oficinas relevantes",
    "open": "Abrir oficina",
    "reflect": "Compare os resultados e registe o que manteria ou alteraria no projeto final.",
    "local": "Os exercícios decorrem fora da aplicação. Este registo pessoal não é uma avaliação.",
    "formats": {
      "short": "Use uma cena de 20 a 60 segundos com uma ação clara.",
      "feature": "Escolha uma cena curta que altere a compreensão de uma personagem.",
      "documentary": "Use uma observação ou entrevista. Obtenha consentimento e preserve o sentido factual.",
      "animation": "Use um storyboard ou animática com uma personagem ou objeto."
    },
    "tasks": {
      "camera": [
        "Enquadramento e luz",
        "Faça duas versões da mesma ação com enquadramentos e direções de luz diferentes. Compare atenção visual e ambiente."
      ],
      "editing": [
        "Ritmo e montagem",
        "Monte os mesmos planos em duas versões. Altere duração ou ordem. Compare ritmo, clareza e sentido."
      ],
      "sound": [
        "Perspetiva sonora",
        "Use a mesma imagem com sons próximos e depois ambientais. Compare intimidade e tensão. Use áudio próprio ou autorizado."
      ],
      "animation": [
        "Timing e movimento",
        "Crie uma animática com posições inicial e final iguais mas dois ritmos. Compare peso, intenção e legibilidade."
      ],
      "research": [
        "Da ideia ao plano de rodagem",
        "Investigue duas formas de realizar a cena. Avalie tempo, acesso, autorizações e segurança. Escolha a abordagem que serve a narrativa."
      ]
    }
  }
} as const;
export function FilmProjectPractice({project,rows,language,onOpen,onChange}:{
 readonly project:FilmProject;readonly rows:readonly InspirationFilm[];readonly language:FilmWorkLanguage;readonly onOpen:(id:string)=>void;readonly onChange:(completed:readonly WorkshopArea[])=>void
}){
 const t=copy[language],exercises=projectPracticeRows(project,rows);
 const done=exercises.filter(e=>e.completed).length;
 return <section className="film-capstone film-project-practice">
  <h3>{t.title}</h3><p>{t.intro}</p><p>{done}/{exercises.length} · {t.progress}</p><progress value={done} max={exercises.length} aria-label={t.progress}/>
  <p>{t.formats[project.format]}</p>
  {exercises.map(e=><details key={e.area} data-practice-area={e.area}><summary>{t.tasks[e.area][0]}{e.recommended?" · "+t.recommended:""}{e.completed?" ✓":""}</summary>
   <p>{t.tasks[e.area][1]}</p>
   {e.sources.length>0&&<><h4>{t.sources}</h4>{e.sources.map(f=><button type="button" key={f.workshopId} className="filmverket-secondary-action" onClick={()=>onOpen(f.id)}>{t.open}: {f.title} ({f.year})</button>)}</>}
   <p>{t.reflect}</p><label className="capstone-check"><input type="checkbox" checked={e.completed} onChange={event=>onChange(toggleProjectPractice(project,e.area,event.target.checked))}/>{t.done}</label>
  </details>)}
  <p className="film-workshop-notice">{t.local}</p>
 </section>;
}
