import type { WorkshopText } from "./scenarioProductionSourceWorkshops.js";
// Original optional offline experiments, not historical production claims.
export const norwegianCanonPracticalExercises: Readonly<Record<string, WorkshopText>> = {
  "scenario_fant_1937": {
    "en": "Film a seated performer through a partly blocked doorway, then in an open frame. Keep the action unchanged. Compare the feeling of confinement.",
    "nb": "Film en sittende person gjennom en delvis blokkert døråpning, deretter i et åpent utsnitt. Behold handlingen. Sammenlign følelsen av ufrihet.",
    "fr": "Filmez une personne assise à travers une porte partiellement obstruée, puis dans un cadre ouvert. Gardez l’action. Comparez l’enfermement ressenti.",
    "pt": "Filme uma pessoa sentada através de uma porta parcialmente obstruída e depois num plano aberto. Mantenha a ação. Compare a sensação de confinamento."
  },
  "scenario_nine_lives_1957": {
    "en": "Record a short walk on safe, flat ground. Edit the same images with and without audible breathing. Compare the impression of effort.",
    "nb": "Film en kort gange på et trygt, flatt område. Klipp de samme bildene med og uten hørbar pust. Sammenlign inntrykket av anstrengelse.",
    "fr": "Filmez une courte marche sur un terrain plat et sûr. Montez les mêmes images avec et sans respiration audible. Comparez l’effort perçu.",
    "pt": "Filme uma caminhada curta num terreno plano e seguro. Monte as mesmas imagens com e sem respiração audível. Compare o esforço percebido."
  },
  "scenario_hunger_1966": {
    "en": "Film a performer looking into a shop window. Cut to the desired object in one version; stay on the face in another. Compare how desire is communicated.",
    "nb": "Film en person som ser inn i et butikkvindu. Klipp til den ønskede gjenstanden i én versjon, bli på ansiktet i den andre. Sammenlign hvordan begjæret uttrykkes.",
    "fr": "Filmez une personne devant une vitrine. Coupez vers l’objet désiré dans une version et restez sur le visage dans l’autre. Comparez l’expression du désir.",
    "pt": "Filme uma pessoa diante de uma montra. Corte para o objeto desejado numa versão e mantenha o rosto na outra. Compare a expressão do desejo."
  },
  "scenario_pinchcliffe_grand_prix_1975": {
    "en": "Animate a toy car over twelve frames, first with equal distances between positions and then with increasing distances. Compare the impression of acceleration.",
    "nb": "Animer en lekebil over tolv bilder, først med jevn avstand mellom posisjonene, deretter med økende avstand. Sammenlign inntrykket av akselerasjon.",
    "fr": "Animez une voiture jouet sur douze images, d’abord avec des distances égales entre positions, puis croissantes. Comparez l’impression d’accélération.",
    "pt": "Anime um carro de brinquedo em doze fotogramas, primeiro com distâncias iguais entre posições e depois crescentes. Compare a impressão de aceleração."
  },
  "scenario_wives_1975": {
    "en": "With consenting performers, record an invented conversation with alternating turns, then overlapping replies. Keep the topic unchanged and compare whose perspective dominates.",
    "nb": "Spill inn en oppdiktet samtale med samtykkende deltakere, først med tydelige taleturer, så med overlappende replikker. Behold temaet og sammenlign hvem som dominerer.",
    "fr": "Avec des participants consentants, enregistrez une conversation fictive à tour de rôle, puis avec des répliques qui se chevauchent. Gardez le sujet et comparez les perspectives dominantes.",
    "pt": "Com participantes que consintam, grave uma conversa fictícia com falas alternadas e depois sobrepostas. Mantenha o tema e compare as perspetivas dominantes."
  },
  "scenario_reprise_2006": {
    "en": "Shoot three neutral actions from an invented day. Arrange them chronologically, then start with the last action before returning to the first. Compare the viewer’s expectations.",
    "nb": "Film tre nøytrale handlinger fra en oppdiktet dag. Sett dem kronologisk, og start deretter med siste handling før du går tilbake til den første. Sammenlign publikums forventninger.",
    "fr": "Filmez trois actions neutres d’une journée imaginaire. Montez-les chronologiquement, puis commencez par la dernière avant de revenir à la première. Comparez les attentes du spectateur.",
    "pt": "Filme três ações neutras de um dia imaginário. Ordene-as cronologicamente e depois comece pela última antes de voltar à primeira. Compare as expectativas do espectador."
  },
  "scenario_ninjababy_2021": {
    "en": "Overlay an original drawn character on a filmed reaction. Place the drawn gesture just before the reaction in one cut and just after it in another. Compare the comic timing.",
    "nb": "Legg en egen tegnet figur over et filmet reaksjonsbilde. Plasser figurens bevegelse rett før reaksjonen i én klippversjon og rett etter i en annen. Sammenlign den komiske timingen.",
    "fr": "Superposez un personnage dessiné original à une réaction filmée. Placez son geste juste avant la réaction dans un montage et juste après dans l’autre. Comparez le rythme comique.",
    "pt": "Sobreponha uma personagem desenhada original a uma reação filmada. Coloque o gesto imediatamente antes da reação numa montagem e logo depois na outra. Compare o ritmo cómico."
  },
  "scenario_armand_2024": {
    "en": "Stage an invented meeting with consenting adults. Film identical dialogue from a fixed observer position, then in alternating close-ups. Compare shifts in sympathy.",
    "nb": "Iscenesett et oppdiktet møte med samtykkende voksne. Film samme dialog fra en fast observatørposisjon, deretter med vekslende nærbilder. Sammenlign hvordan sympatien flyttes.",
    "fr": "Mettez en scène une réunion fictive avec des adultes consentants. Filmez le même dialogue depuis un point fixe puis en gros plans alternés. Comparez les déplacements de sympathie.",
    "pt": "Encene uma reunião fictícia com adultos que consintam. Filme o mesmo diálogo de um ponto fixo e depois em grandes planos alternados. Compare as mudanças de simpatia."
  }
};
export function getNorwegianCanonPracticalExercise(scenarioId: string): WorkshopText | undefined {
  return Object.hasOwn(norwegianCanonPracticalExercises, scenarioId) ? norwegianCanonPracticalExercises[scenarioId] : undefined;
}
