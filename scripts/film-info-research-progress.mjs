// Research ledger progress is distinct from registered viewing coverage.
export function buildResearchProgress(rows, entries) {
  const latest = new Map();
  for (const entry of entries) {
    const prior = latest.get(entry.id);
    if (!prior || prior.reviewedOn <= entry.reviewedOn) latest.set(entry.id,entry);
  }
  const positive = { free: "hasFree", paid: "hasProvider", subscription: "hasSubscription" };
  const records = rows.map(row => {
    const review = latest.get(row.id);
    const outcome = review?.outcome ?? null;
    const priority = !row.hasRoute ? "missing-route" : !row.hasFree ? "missing-free" : !row.freeSubtitles ? "missing-free-subtitle" : "remaining-review";
    let status = "unreviewed";
    if (review) {
      if (outcome === "negative" || outcome === "foreign_only") status = "reviewed";
      else if (Object.hasOwn(positive,outcome)) status = row[positive[outcome]] ? "reviewed" : "route-mismatch";
      else status = "unresolved";
    }
    return { id:row.id,title:row.title,year:row.year,priority,status,outcome,reviewedOn:review?.reviewedOn ?? null };
  });
  const priorityRank = { "missing-route":0,"missing-free":1,"missing-free-subtitle":2,"remaining-review":3 };
  const statusRank = { unreviewed:0,"route-mismatch":1,unresolved:2,reviewed:3 };
  const compare = (a,b) => priorityRank[a.priority]-priorityRank[b.priority] || statusRank[a.status]-statusRank[b.status] || (a.reviewedOn ?? "").localeCompare(b.reviewedOn ?? "") || a.year-b.year || a.id.localeCompare(b.id);
  // Complete first-pass coverage before repeatedly revisiting inconclusive leads.
  // Within each pass, missing routes retain priority over free and subtitle gaps.
  const pending = records.filter(r=>r.status!=="reviewed").sort((a,b) =>
    Number(a.status !== "unreviewed") - Number(b.status !== "unreviewed") || compare(a,b));
  const revisit = records.filter(r=>r.status==="reviewed" && r.priority!=="remaining-review").sort(compare);
  const count = status => records.filter(r=>r.status===status).length;
  return { summary:{total:rows.length,reviewed:count("reviewed"),unreviewed:count("unreviewed"),unresolved:count("unresolved"),routeMismatch:count("route-mismatch"),remaining:pending.length,reviewedWithoutRoute:revisit.filter(r=>r.priority==="missing-route").length}, pending, revisit, nextBatch:pending.slice(0,40) };
}

/** Free-route research is independent of the general viewing-route outcome.
 * A paid listing or a generic negative review does not complete this queue.
 * A source lead, conflict or negative search is not proof of availability.
 */
export function buildFreeResearchProgress(rows, entries) {
  const latest = new Map();
  for (const entry of entries) {
    if (!entry.freeReview) continue;
    const prior = latest.get(entry.id);
    if (!prior || prior.reviewedOn <= entry.reviewedOn) latest.set(entry.id, entry);
  }
  const missing = rows.filter(row => !row.hasFree).map(row => {
    const review = latest.get(row.id);
    return {
      id: row.id, title: row.title, year: row.year,
      hasRoute: !!row.hasRoute,
      status: !review ? "unreviewed" : review.freeReview === "registered" ? "route-mismatch" : review.freeReview,
      reviewedOn: review?.reviewedOn ?? null,
    };
  });
  const rank = { unreviewed: 0, "route-mismatch": 1, lead: 2, conflict: 3, "not-found": 4 };
  const pending = missing.slice().sort((a,b) =>
    rank[a.status] - rank[b.status] ||
    Number(a.hasRoute) - Number(b.hasRoute) ||
    (a.reviewedOn ?? "").localeCompare(b.reviewedOn ?? "") ||
    a.year - b.year || a.id.localeCompare(b.id));
  const count = status => missing.filter(row => row.status === status).length;
  return {
    summary: {
      total: rows.length, withFree: rows.length - missing.length, withoutFree: missing.length,
      researchedWithoutFree: missing.length - count("unreviewed"),
      unreviewed: count("unreviewed"), leads: count("lead"), conflicts: count("conflict"),
      notFound: count("not-found"), routeMismatch: count("route-mismatch"),
    },
    nextBatch: pending.slice(0,50), pending,
  };
}
