import {rosterTrust} from "./studioCareerRelationships.js";
import type { CareerRosterEntry, CareerState } from "../domain/career.js";
import type { ActorId, CrewMemberId } from "../domain/ids.js";

/** Record one film's crew and cast into the studio's collaboration history. */
export function recordCareerRosterFilm(
  careerState: CareerState,
  filmTitle: string,
  crewMemberIds: readonly CrewMemberId[],
  actorIds: readonly ActorId[],
  relationshipChanges?:{readonly crew:Readonly<Record<string,number>>;readonly cast:Readonly<Record<string,number>>}
): CareerState {
  return {
    ...careerState,
    crewRoster: addToRoster(careerState.crewRoster, filmTitle, crewMemberIds,relationshipChanges?.crew),
    castRoster: addToRoster(careerState.castRoster, filmTitle, actorIds,relationshipChanges?.cast)
  };
}

function addToRoster<Id extends string>(
  roster: Readonly<Record<Id, CareerRosterEntry>>,
  filmTitle: string,
  ids: readonly Id[],
  changes?:Readonly<Record<string,number>>
): Readonly<Record<Id, CareerRosterEntry>> {
  const updatedRoster: Record<Id, CareerRosterEntry> = { ...roster };
  for (const id of new Set(ids)) {
    const existingEntry = updatedRoster[id];
    const previous=rosterTrust(existingEntry);
    const raw=changes?.[id];
    const delta=typeof raw==="number"&&Number.isFinite(raw)?Math.max(-12,Math.min(12,Math.round(raw))):0;
    const trust=Math.max(0,Math.min(100,previous+delta));
    updatedRoster[id] = {
      ...existingEntry,
      filmsWorked: (existingEntry?.filmsWorked ?? 0) + 1,
      lastFilmTitle: filmTitle,
      ...(changes?{trust,lastTrustDelta:trust-previous}:{})
    };
  }
  return updatedRoster;
}
