import {quoteContract,contractPremium,type ContractOffer,type ContractQuote} from "../../core/studioCareerContracts.js";
import {personAmbition,type AmbitionId} from "../../core/studioCareerAmbitions.js";
import {rosterTrust} from "../../core/studioCareerRelationships.js";
import actorsJson from "../../../data/film/actors.json";
import crewMembersJson from "../../../data/film/crew_members.json";
import locationScoutingBriefsJson from "../../../data/film/location_scouting_briefs.json";
import locationsJson from "../../../data/film/locations.json";

import { applyActorRosterGrowth, applyCrewRosterGrowth } from "../../core/applyRosterGrowth.js";
import { applyBudgetPriority, type BudgetPriorityResult, type StudioCareerBudgetPriorityId } from "../../core/studioCareerBudgetPriority.js";
import { attachLocationToProject } from "../../core/attachLocationToProject.js";
import { calculateCastingChemistry } from "../../core/calculateCastingChemistry.js";
import { castActor, scoreActorForProject } from "../../core/castActor.js";
import { evaluateProductionTeam } from "../../core/evaluateProductionTeam.js";
import { hireCrewMember } from "../../core/hireCrewMember.js";
import { scoreCrewMemberForProject } from "../../core/scoreCrewMemberForProject.js";
import { scoutLocations } from "../../core/scoutLocations.js";
import type { CareerState } from "../../domain/career.js";
import type {
  Actor,
  CastingFitScore,
  CrewDiscipline,
  CrewFitScore,
  CrewMember,
  ProductionTeamEvaluation,
  CastingChemistryResult
} from "../../domain/crew.js";
import type { FilmProject } from "../../domain/film.js";
import type { Location, LocationFitScore, LocationScoutingBrief } from "../../domain/location.js";
import type { PipelineStepSummary } from "../types.js";
import { adaptFilmSeedData } from "./adaptFilmSeedData.js";
import type { DevelopmentStepResult } from "./createDevelopmentStepRun.js";
import type { ProjectRunContext } from "./createProjectRunContext.js";

const REQUIRED_DISCIPLINES = ["directing", "cinematography", "editing"] as const;
export type RequiredCrewDiscipline = typeof REQUIRED_DISCIPLINES[number];

interface PreProductionSeedData {
  readonly actors: readonly Actor[];
  readonly crewMembers: readonly CrewMember[];
  readonly locations: readonly Location[];
  readonly locationScoutingBriefs: readonly LocationScoutingBrief[];
}

const preProductionData = adaptFilmSeedData<PreProductionSeedData>({
  actors: actorsJson,
  crewMembers: crewMembersJson,
  locations: locationsJson,
  locationScoutingBriefs: locationScoutingBriefsJson
});

export interface PreProductionChoices {
  readonly contractOffers?:Readonly<Record<string,ContractOffer>>;
  readonly budgetPriorityId?: StudioCareerBudgetPriorityId;
  readonly locationId: string;
  readonly crewMemberIds: readonly string[];
  readonly actorIds: readonly string[];
}

export interface PreProductionLocationOption {
  readonly id: string;
  readonly name: string;
  readonly city: string;
  readonly type: string;
  readonly summary: string;
  readonly totalScore: number;
  readonly notes: readonly string[];
  readonly recommended: boolean;
}

export interface CrewCandidateOption {
  readonly id: string;
  readonly name: string;
  readonly discipline: RequiredCrewDiscipline;
  readonly roleLabel: string;
  readonly experience: number;
  readonly reliability: number;
  readonly fee: number;
  readonly styleTags: readonly string[];
  readonly score: CrewFitScore;
  readonly previousFilmsTogether: number;
  readonly ambition?:AmbitionId|undefined;
  readonly studioTrust?:number;
  readonly lastTrustDelta?:number;
}

export interface CrewCandidateGroup {
  readonly discipline: RequiredCrewDiscipline;
  readonly label: string;
  readonly candidates: readonly CrewCandidateOption[];
}

export interface ActorCandidateOption {
  readonly id: string;
  readonly name: string;
  readonly actingStyle: string;
  readonly starPower: number;
  readonly reliability: number;
  readonly fee: number;
  readonly chemistryTags: readonly string[];
  readonly score: CastingFitScore;
  readonly previousFilmsTogether: number;
  readonly ambition?:AmbitionId|undefined;
  readonly studioTrust?:number;
  readonly lastTrustDelta?:number;
}

export interface HiredCrewResult {
  readonly id: string;
  readonly name: string;
  readonly discipline: CrewDiscipline;
  readonly roleLabel: string;
  readonly fitScore: number;
}

export interface CastActorResult {
  readonly id: string;
  readonly name: string;
  readonly fitScore: number;
}

export interface PreProductionStepResult {
  readonly contracts?:readonly ContractQuote[];
  readonly contractPremium?:number;
  /** Optional on completed films saved before budget priorities existed. */
  readonly budgetPriority?: BudgetPriorityResult;
  readonly projectState: FilmProject;
  readonly location: {
    readonly id: string;
    readonly name: string;
    readonly score: number;
    readonly notes: readonly string[];
    readonly projectLocationCount: number;
  };
  readonly crew: {
    readonly hired: readonly HiredCrewResult[];
    readonly projectCrewCount: number;
  };
  readonly casting: {
    readonly actors: readonly CastActorResult[];
    readonly chemistryScore: number;
    readonly sharedChemistryTags: readonly string[];
    readonly chemistryNote: string;
    readonly projectActorCount: number;
  };
  readonly teamEvaluation: ProductionTeamEvaluation;
  readonly pipelineStep: PipelineStepSummary;
}

export function getPreProductionLocationOptions(
  projectContext: ProjectRunContext,
  developmentResult: DevelopmentStepResult
): readonly PreProductionLocationOption[] {
  const brief = getScoutingBrief(projectContext, developmentResult);
  const scouting = scoutLocations(developmentResult.projectState, preProductionData.locations, brief);

  return scouting.rankedLocations.slice(0, 5).map((score) => {
    const location = requireItem(preProductionData.locations, score.locationId, "location");
    return toLocationOption(location, score, developmentResult);
  });
}

export function getCrewCandidatesByDiscipline(
  developmentResult: DevelopmentStepResult,
  careerState?: CareerState
): readonly CrewCandidateGroup[] {
  return REQUIRED_DISCIPLINES.map((discipline) => ({
    discipline,
    label: formatDiscipline(discipline),
    candidates: preProductionData.crewMembers
      .filter((crewMember) => crewMember.discipline === discipline)
      .map((crewMember) => toCrewCandidate(developmentResult.projectState, crewMember, discipline, careerState))
      .sort((left, right) => right.score.totalScore - left.score.totalScore)
  }));
}

export function getActorCandidates(
  developmentResult: DevelopmentStepResult,
  careerState?: CareerState
): readonly ActorCandidateOption[] {
  return preProductionData.actors
    .map((actor) => {
      const grownActor = applyActorRosterGrowth(actor, careerState?.castRoster[actor.id]);
      return {
        id: actor.id,
        name: actor.name,
        actingStyle: formatLabel(actor.actingStyle),
        starPower: actor.starPower,
        reliability: grownActor.reliability,
        fee: actor.fee,
        chemistryTags: grownActor.chemistryTags,
        score: scoreActorForProject(developmentResult.projectState, grownActor),
        previousFilmsTogether: careerState?.castRoster[actor.id]?.filmsWorked ?? 0,
        ambition:personAmbition(actor.id),
        studioTrust:rosterTrust(careerState?.castRoster[actor.id]),
        lastTrustDelta:careerState?.castRoster[actor.id]?.lastTrustDelta??0
      };
    })
    .sort((left, right) => right.score.totalScore - left.score.totalScore);
}

/**
 * Preview ensemble chemistry before casting is locked. Reuse the same grown
 * roster data and calculation as final pre-production; no score bonus is given.
 */
export function previewCastingChemistry(
  selectedActorIds: readonly string[],
  careerState?: CareerState
): CastingChemistryResult {
  const selected = new Set(selectedActorIds);
  return calculateCastingChemistry(
    preProductionData.actors
      .filter((actor) => selected.has(actor.id))
      .map((actor) => applyActorRosterGrowth(actor, careerState?.castRoster[actor.id]))
  );
}

export function createPreProductionResult(
  projectContext: ProjectRunContext,
  developmentResult: DevelopmentStepResult,
  choices: PreProductionChoices
): PreProductionStepResult {
  validateChoices(choices);

  const locationOptions = getPreProductionLocationOptions(projectContext, developmentResult);
  const locationOption = requireItem(locationOptions, choices.locationId, "scouted location option");
  const location = requireItem(preProductionData.locations, choices.locationId, "location");
  let project = attachLocationToProject(developmentResult.projectState, location).project;

  const grownCrewMembers = preProductionData.crewMembers.map((crewMember) =>
    applyCrewRosterGrowth(crewMember, projectContext.careerState.crewRoster[crewMember.id]));
  const grownActors = preProductionData.actors.map((actor) =>
    applyActorRosterGrowth(actor, projectContext.careerState.castRoster[actor.id]));
  // Omitted offers keep historical programmatic callers compatible; live career
  // always supplies an explicit offer map, including when all terms are standard.
  const contracts=choices.contractOffers?[...choices.crewMemberIds.map(id=>{const p=requireItem(grownCrewMembers,id,"crew member");return quoteContract({...p,studioTrust:rosterTrust(projectContext.careerState.crewRoster[p.id])},choices.contractOffers?.[id]);}),...choices.actorIds.map(id=>{const p=requireItem(grownActors,id,"actor");return quoteContract({...p,studioTrust:rosterTrust(projectContext.careerState.castRoster[p.id])},choices.contractOffers?.[id]);})]:undefined;
  const premium=contracts?contractPremium(contracts):0;

  const hiredCrew = choices.crewMemberIds.map((crewMemberId) => {
    const crewMember = requireItem(grownCrewMembers, crewMemberId, "crew member");
    const score = scoreCrewMemberForProject(project, crewMember);
    project = hireCrewMember(project, crewMember, score).project;
    return {
      id: crewMember.id,
      name: crewMember.name,
      discipline: crewMember.discipline,
      roleLabel: formatDiscipline(crewMember.discipline),
      fitScore: score.totalScore
    };
  });

  const castActors = choices.actorIds.map((actorId) => {
    const actor = requireItem(grownActors, actorId, "actor");
    const score = scoreActorForProject(project, actor);
    project = castActor(project, actor, score).project;
    return { actor, result: { id: actor.id, name: actor.name, fitScore: score.totalScore } };
  });
  const chemistry = calculateCastingChemistry(castActors.map(({ actor }) => actor));
  const evaluatedTeam = evaluateProductionTeam(project, grownCrewMembers, grownActors);
  const { teamEvaluation, budgetPriority } = applyBudgetPriority(evaluatedTeam, project.budget, choices.budgetPriorityId);

  return {
    ...(contracts?{contracts,contractPremium:premium}:{}),
    budgetPriority,
    projectState: project,
    location: {
      id: location.id,
      name: location.name,
      score: locationOption.totalScore,
      notes: locationOption.notes,
      projectLocationCount: project.locationIds.length
    },
    crew: {
      hired: hiredCrew,
      projectCrewCount: project.crewMemberIds.length
    },
    casting: {
      actors: castActors.map(({ result }) => result),
      chemistryScore: chemistry.chemistryScore,
      sharedChemistryTags: chemistry.sharedTags,
      chemistryNote: chemistry.note,
      projectActorCount: project.actorIds.length
    },
    teamEvaluation,
    pipelineStep: {
      label: "Pre-production locked",
      detail: `${hiredCrew.length} key crew · ${castActors.length} cast · ${location.name}`,
      score: teamEvaluation.overall
    }
  };
}

function getScoutingBrief(
  projectContext: ProjectRunContext,
  developmentResult: DevelopmentStepResult
): LocationScoutingBrief | undefined {
  if (developmentResult.path === "location") {
    return requireItem(preProductionData.locationScoutingBriefs, developmentResult.briefId, "location scouting brief");
  }
  return preProductionData.locationScoutingBriefs.find((brief) => brief.genreId === projectContext.filmProjectState.genreId);
}

function toLocationOption(
  location: Location,
  score: LocationFitScore,
  developmentResult: DevelopmentStepResult
): PreProductionLocationOption {
  return {
    id: location.id,
    name: location.name,
    city: location.city,
    type: formatLabel(location.type),
    summary: location.summary,
    totalScore: score.totalScore,
    notes: score.notes.slice(0, 3),
    recommended: developmentResult.path === "location" && developmentResult.topLocationId === location.id
  };
}

function toCrewCandidate(
  project: FilmProject,
  crewMember: CrewMember,
  discipline: RequiredCrewDiscipline,
  careerState?: CareerState
): CrewCandidateOption {
  const grownCrewMember = applyCrewRosterGrowth(crewMember, careerState?.crewRoster[crewMember.id]);

  return {
    id: crewMember.id,
    name: crewMember.name,
    discipline,
    roleLabel: formatDiscipline(discipline),
    experience: grownCrewMember.experience,
    reliability: grownCrewMember.reliability,
    fee: crewMember.fee,
    styleTags: grownCrewMember.styleTags,
    score: scoreCrewMemberForProject(project, grownCrewMember),
    previousFilmsTogether: careerState?.crewRoster[crewMember.id]?.filmsWorked ?? 0,
    ambition:personAmbition(crewMember.id),
    studioTrust:rosterTrust(careerState?.crewRoster[crewMember.id]),
    lastTrustDelta:careerState?.crewRoster[crewMember.id]?.lastTrustDelta??0
  };
}

function validateChoices(choices: PreProductionChoices): void {
  if (!choices.locationId) throw new Error("Choose one location before locking pre-production.");

  const selectedCrew = choices.crewMemberIds.map((id) => requireItem(preProductionData.crewMembers, id, "crew member"));
  for (const discipline of REQUIRED_DISCIPLINES) {
    if (!selectedCrew.some((crewMember) => crewMember.discipline === discipline)) {
      throw new Error(`Hire one ${formatDiscipline(discipline).toLowerCase()} candidate before locking pre-production.`);
    }
  }
  if (new Set(choices.actorIds).size < 2) {
    throw new Error("Cast at least two actors before locking pre-production.");
  }
}

function requireItem<TItem extends { readonly id: string }>(
  items: readonly TItem[],
  id: string,
  label: string
): TItem {
  const item = items.find((candidate) => candidate.id === id);
  if (!item) throw new Error(`Missing ${label}: ${id}`);
  return item;
}

function formatDiscipline(value: CrewDiscipline): string {
  if (value === "cinematography") return "Cinematographer";
  if (value === "directing") return "Director";
  if (value === "editing") return "Editor";
  return formatLabel(value);
}

function formatLabel(value: string): string {
  return value.replaceAll("_", " ");
}
