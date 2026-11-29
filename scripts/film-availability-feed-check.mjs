// An authorized, normalized feed endpoint is required. No raw provider API assumptions.
import { prepareFilmAvailabilitySnapshot } from "../dist/core/filmAvailabilityImport.js";

const MAX_BYTES = 5 * 1024 * 1024;
export async function checkFilmAvailabilityFeed(env = process.env, request = fetch, now = Date.now()) {
  if (env.FILM_AVAILABILITY_ENABLED !== "true") return { status: "disabled" };
  const endpoint = new URL(env.FILM_AVAILABILITY_ENDPOINT ?? "");
  const token = env.FILM_AVAILABILITY_TOKEN;
  if (endpoint.protocol !== "https:" || endpoint.username || endpoint.password || endpoint.search || endpoint.hash || !token || /[\r\n]/.test(token)) throw new Error("Invalid feed configuration");
  const response = await request(endpoint, {
    headers: { Accept: "application/json", Authorization: "Bearer " + token },
    redirect: "error", signal: AbortSignal.timeout(30000), cache: "no-store",
  });
  if (!response.ok || !/^application\/(?:json|[\w.+-]+\+json)(?:\s*;|$)/i.test(response.headers.get("content-type") ?? "") || !response.body) throw new Error("Feed unavailable or invalid");
  const declared = Number(response.headers.get("content-length") ?? 0);
  if (declared > MAX_BYTES) { await response.body.cancel(); throw new Error("Feed too large"); }
  const reader = response.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0, content = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BYTES) throw new Error("Feed too large");
      content += decoder.decode(value, { stream: true });
    }
    content += decoder.decode();
  } finally { await reader.cancel(); }
  const report = prepareFilmAvailabilitySnapshot(JSON.parse(content), now);
  if (!report.accepted) throw new Error("No current registered offers accepted");
  // Only counts are returned or logged. Never publish source payload or prices here.
  return { status: "validated", inputRows: report.inputRows, registeredOffers: report.registeredOffers, accepted: report.accepted, omittedOffers: report.omittedOffers };
}
