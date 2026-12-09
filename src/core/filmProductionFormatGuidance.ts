import type {FilmWorkLanguage} from "./filmWorkLanguage.js";
import type {ProjectFormat,ProjectPhase} from "./filmPersonalProjects.js";
const guidance={
  "nb": {
    "short": {
      "idea": "Velg én dramatisk situasjon med tydelig vending og avslutning.",
      "research": "Finn referanser til konsentrert fortelling, og prøv scenens visuelle idé.",
      "planning": "Prioriter de viktigste innstillingene og planlegg en gjennomførbar opptaksdag.",
      "production": "Sikre handlingens kontinuitet, reaksjoner og romlyd før du går videre.",
      "editing": "Prøv å kutte alt som ikke endrer publikums forståelse.",
      "finished": "Kontroller spilletid og lag en visningsklar versjon med rulletekst."
    },
    "feature": {
      "idea": "Utvikle karakterbue, hovedkonflikt og vendepunkter gjennom hele filmen.",
      "research": "Undersøk miljø, karakterarbeid og tone; test nøkkelscener.",
      "planning": "Del manus i opptaksblokker og beregn tid, bemanning og reserveplaner.",
      "production": "Følg opp kontinuitet, dekningsbilder og daglig gjennomgang av materialet.",
      "editing": "Se første gjennomklipp som helhet; vurder karakterbuer og dramatisk rytme.",
      "finished": "Planlegg lydmiks, fargekorrigering, master og dokumentasjon for distribusjon."
    },
    "documentary": {
      "idea": "Formuler et åpent undersøkelsesspørsmål uten å bestemme konklusjonen på forhånd.",
      "research": "Vurder kildenes uavhengighet, deltakernes samtykke og kontekst.",
      "planning": "Planlegg intervjuer, observasjoner, tilgang og håndtering av sensitive opptak.",
      "production": "Dokumenter sammenheng, endringer i samtykke og kildeopplysninger under opptak.",
      "editing": "Kontroller sitater, fakta og klipp som kan endre betydningen av en uttalelse.",
      "finished": "Gjennomgå faktagrunnlag, rettigheter, personvern og eventuelle avtaler med deltakere."
    },
    "animation": {
      "idea": "Definer figurens handling, visuell stil og animasjonsteknikk.",
      "research": "Test bevegelse, materialer og uttrykk med en kort animatikk.",
      "planning": "Lag storyboard, bildeplan og oversikt over figurer, bakgrunner og gjenbruk.",
      "production": "Produser nøkkelposisjoner, mellomfaser og versjoner med tydelig filstruktur.",
      "editing": "Kontroller timing, kontinuitet, kompositering og synkronisering av lyd.",
      "finished": "Kontroller bildesekvenser, endelig eksport og arkiver prosjektets kildefiler."
    }
  },
  "en": {
    "short": {
      "idea": "Choose one dramatic situation with a clear turn and ending.",
      "research": "Find examples of concentrated storytelling and test the scene's visual idea.",
      "planning": "Prioritize essential shots and plan a feasible shooting day.",
      "production": "Capture continuity, reactions and room tone before moving on.",
      "editing": "Try removing anything that does not change the audience's understanding.",
      "finished": "Check running time and prepare a screening-ready version with credits."
    },
    "feature": {
      "idea": "Develop the character arc, central conflict and turning points across the film.",
      "research": "Research settings, character work and tone; test key scenes.",
      "planning": "Break the script into shooting blocks and estimate time, crew and contingencies.",
      "production": "Track continuity, coverage and daily review of footage.",
      "editing": "Watch the first assembly as a whole; assess character arcs and dramatic rhythm.",
      "finished": "Plan sound mix, colour grading, masters and distribution documentation."
    },
    "documentary": {
      "idea": "Frame an open research question without deciding the conclusion in advance.",
      "research": "Assess source independence, participant consent and context.",
      "planning": "Plan interviews, observation, access and sensitive footage handling.",
      "production": "Document context, changes in consent and source details while filming.",
      "editing": "Check quotations, facts and edits that could alter a statement's meaning.",
      "finished": "Review factual accuracy, rights, privacy and participant agreements."
    },
    "animation": {
      "idea": "Define the character's action, visual style and animation technique.",
      "research": "Test motion, materials and expression with a short animatic.",
      "planning": "Prepare storyboard, shot plan and inventory of characters, backgrounds and reusable assets.",
      "production": "Produce key poses, in-betweens and versions with clear file organization.",
      "editing": "Check timing, continuity, compositing and sound synchronization.",
      "finished": "Check frame sequences and final export; archive source project files."
    }
  },
  "fr": {
    "short": {
      "idea": "Choisissez une situation dramatique avec un retournement et une fin clairs.",
      "research": "Étudiez des récits condensés et testez l’idée visuelle de la scène.",
      "planning": "Priorisez les plans essentiels et prévoyez une journée de tournage réaliste.",
      "production": "Assurez la continuité, les réactions et le son d’ambiance avant de poursuivre.",
      "editing": "Essayez de retirer ce qui ne change pas la compréhension du public.",
      "finished": "Vérifiez la durée et préparez une version projetable avec générique."
    },
    "feature": {
      "idea": "Développez les arcs des personnages, le conflit et les tournants du film.",
      "research": "Étudiez les milieux, les personnages et le ton ; testez les scènes clés.",
      "planning": "Découpez le scénario en blocs de tournage et estimez temps, équipe et imprévus.",
      "production": "Suivez les raccords, la couverture et la revue quotidienne des prises.",
      "editing": "Regardez le premier assemblage dans son ensemble ; évaluez arcs et rythme.",
      "finished": "Planifiez mixage, étalonnage, masters et documentation de diffusion."
    },
    "documentary": {
      "idea": "Formulez une question ouverte sans décider d’avance de la conclusion.",
      "research": "Évaluez indépendance des sources, consentement et contexte.",
      "planning": "Planifiez entretiens, observation, accès et gestion des prises sensibles.",
      "production": "Documentez contexte, changements de consentement et sources au tournage.",
      "editing": "Vérifiez citations, faits et coupes pouvant modifier le sens des propos.",
      "finished": "Revoyez exactitude, droits, vie privée et accords des participants."
    },
    "animation": {
      "idea": "Définissez l’action du personnage, le style et la technique d’animation.",
      "research": "Testez mouvement, matériaux et expression avec une courte animatique.",
      "planning": "Préparez storyboard, découpage et inventaire des personnages, décors et éléments réutilisables.",
      "production": "Produisez poses clés, intervalles et versions avec des fichiers bien organisés.",
      "editing": "Vérifiez timing, continuité, compositing et synchronisation sonore.",
      "finished": "Vérifiez les séquences d’images et l’export final ; archivez les fichiers sources."
    }
  },
  "pt": {
    "short": {
      "idea": "Escolha uma situação dramática com uma viragem e um final claros.",
      "research": "Estude narrativas concisas e teste a ideia visual da cena.",
      "planning": "Priorize os planos essenciais e planeie um dia de rodagem viável.",
      "production": "Garanta continuidade, reações e som ambiente antes de avançar.",
      "editing": "Experimente cortar o que não altera a compreensão do público.",
      "finished": "Verifique a duração e prepare uma versão para exibição com créditos."
    },
    "feature": {
      "idea": "Desenvolva arcos das personagens, conflito central e pontos de viragem.",
      "research": "Investigue ambientes, personagens e tom; teste cenas-chave.",
      "planning": "Divida o guião em blocos de rodagem e estime tempo, equipa e imprevistos.",
      "production": "Acompanhe continuidade, cobertura e revisão diária das imagens.",
      "editing": "Veja a primeira montagem como um todo; avalie arcos e ritmo dramático.",
      "finished": "Planeie mistura sonora, correção de cor, masters e documentação de distribuição."
    },
    "documentary": {
      "idea": "Formule uma questão aberta sem decidir antecipadamente a conclusão.",
      "research": "Avalie independência das fontes, consentimento dos participantes e contexto.",
      "planning": "Planeie entrevistas, observação, acesso e gestão de imagens sensíveis.",
      "production": "Documente contexto, alterações de consentimento e fontes durante a rodagem.",
      "editing": "Verifique citações, factos e cortes que possam alterar o sentido das declarações.",
      "finished": "Reveja rigor factual, direitos, privacidade e acordos com participantes."
    },
    "animation": {
      "idea": "Defina a ação da personagem, o estilo visual e a técnica de animação.",
      "research": "Teste movimento, materiais e expressão com uma animática curta.",
      "planning": "Prepare storyboard, plano de imagens e inventário de personagens, fundos e elementos reutilizáveis.",
      "production": "Produza poses-chave, intervalos e versões com ficheiros bem organizados.",
      "editing": "Verifique timing, continuidade, composição e sincronização sonora.",
      "finished": "Verifique sequências de imagens e exportação final; arquive os ficheiros-fonte."
    }
  }
} as const satisfies Record<FilmWorkLanguage,Record<ProjectFormat,Record<ProjectPhase,string>>>;
export function productionFormatGuidance(language:FilmWorkLanguage,format:ProjectFormat,phase:ProjectPhase):string{
 return guidance[language][format][phase];
}
