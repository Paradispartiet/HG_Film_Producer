import assert from "node:assert/strict";
import test from "node:test";
import { mergeNorwegianCanonExpansion, norwegianCanonExpansionDefinitions, scenarioMatchesNorwegianCanonDefinition } from "./norwegianCanonExpansion.js";
import { createModernCanonBriefBlueprint } from "./modernCanonBriefBlueprint.js";

test("32 Norwegian canon titles are unique and the merge is idempotent", () => {
  assert.equal(norwegianCanonExpansionDefinitions.length, 32);
  const merged = mergeNorwegianCanonExpansion([]);
  assert.equal(merged.length, 32);
  assert.equal(new Set(merged.map(s => s.id)).size, 32);
  assert.deepEqual(mergeNorwegianCanonExpansion(merged), merged);
  for (const definition of norwegianCanonExpansionDefinitions) {
    assert.equal(merged.filter(s => scenarioMatchesNorwegianCanonDefinition(s, definition)).length, 1);
    const blueprint = createModernCanonBriefBlueprint(definition);
    assert.ok(blueprint.screenplayTargets.length >= 3);
    assert.ok(blueprint.cinematographyTargets.length >= 3);
    assert.ok(blueprint.editingTargets.length >= 3);
    assert.ok(blueprint.soundTargets.length >= 3);
  }
});

test("translated title resolves existing identity without replacing it", () => {
  const merged = mergeNorwegianCanonExpansion([]);
  const original = merged.find(s => s.id === "scenario_pathfinder_1987")!;
  const existing = { ...original, id: "existing_pathfinder", film: { ...original.film, title: "Pathfinder" } };
  const result = mergeNorwegianCanonExpansion([existing]);
  assert.equal(result.length, 32);
  assert.equal(result[0], existing);
});
