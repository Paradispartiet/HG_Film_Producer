export const SHOOT_SCENES=["event","team","strategy","review"] as const;
export type ShootScene=typeof SHOOT_SCENES[number];
export function nextShootScene(scene:ShootScene,hasEvent:boolean):ShootScene{
 if(!hasEvent)return "event";
 return SHOOT_SCENES[Math.min(SHOOT_SCENES.length-1,SHOOT_SCENES.indexOf(scene)+1)]??"event";
}
export function previousShootScene(scene:ShootScene):ShootScene{return SHOOT_SCENES[Math.max(0,SHOOT_SCENES.indexOf(scene)-1)]??"event";}
export const SHOOT_SCENE_COPY={
 nb:{event:"Situasjon",team:"Teamet",strategy:"Opptaksstrategi",review:"Bekreft",result:"Dagens resultat",next:"Fortsett",back:"Tilbake",nextDay:"Neste opptaksdag",nav:"Opptaksdagens beslutninger",context:"Bakgrunn og manus",situation:"Velg situasjonen du vil håndtere.",teamIntro:"Lytt til teamet og velg hvordan du vil støtte dem.",strategyIntro:"Velg hvordan opptaket skal gjennomføres.",reviewIntro:"Se gjennom valgene før du gjennomfører dagen.",resultIntro:"Dette skjedde på opptaksdagen. Resultatet er lagret."},
 en:{event:"Situation",team:"The crew",strategy:"Shooting strategy",review:"Confirm",result:"Day result",next:"Continue",back:"Back",nextDay:"Next shoot day",nav:"Shoot day decisions",context:"Background and screenplay",situation:"Choose the situation you want to handle.",teamIntro:"Listen to the crew and choose how to support them.",strategyIntro:"Choose how to carry out the shoot.",reviewIntro:"Review your choices before completing the day.",resultIntro:"This is what happened on set. The result is saved."},
 fr:{event:"Situation",team:"L’équipe",strategy:"Stratégie de tournage",review:"Confirmer",result:"Bilan de la journée",next:"Continuer",back:"Retour",nextDay:"Jour de tournage suivant",nav:"Décisions de tournage",context:"Contexte et scénario",situation:"Choisissez la situation à gérer.",teamIntro:"Écoutez l’équipe et choisissez comment la soutenir.",strategyIntro:"Choisissez comment réaliser le tournage.",reviewIntro:"Relisez vos choix avant de terminer la journée.",resultIntro:"Voici le résultat du tournage. Il est enregistré."},
 pt:{event:"Situação",team:"A equipa",strategy:"Estratégia de rodagem",review:"Confirmar",result:"Resultado do dia",next:"Continuar",back:"Voltar",nextDay:"Próximo dia de rodagem",nav:"Decisões de rodagem",context:"Contexto e argumento",situation:"Escolha a situação a gerir.",teamIntro:"Ouça a equipa e escolha como apoiá-la.",strategyIntro:"Escolha como realizar a rodagem.",reviewIntro:"Reveja as escolhas antes de concluir o dia.",resultIntro:"Este é o resultado da rodagem. Está guardado."}
} as const;
