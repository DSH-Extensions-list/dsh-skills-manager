const SEARCH_URL = "https://skills.sh/api/search";
const MAX_QUERY_LENGTH = 100;
const MAX_RESPONSE_BYTES = 1 << 20;
const MAX_RESULTS = 100;
const IDENTIFIER = /^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/;
function catalogError(message, statusCode, code) {
  return Object.assign(new Error(message), { statusCode, code });
}
function boundedString(value, maxLength) {
  if (typeof value !== "string") return void 0;
  const text = value.trim();
  return text && text.length <= maxLength ? text : void 0;
}
async function searchSkillsSh(query) {
  const normalized = typeof query === "string" ? query.trim() : "";
  if (!normalized || normalized.length > MAX_QUERY_LENGTH) {
    throw catalogError("Search text must be nonempty and at most 100 characters", 400, "error.catalog.query");
  }
  const url = new URL(SEARCH_URL);
  url.searchParams.set("q", normalized);
  let response;
  try {
    response = await fetch(url, {
      headers: { accept: "application/json" },
      redirect: "error",
      signal: AbortSignal.timeout(1e4)
    });
  } catch {
    throw catalogError("skills.sh search is temporarily unavailable", 502, "error.catalog.upstream");
  }
  if (!response.ok) {
    throw catalogError("skills.sh search is temporarily unavailable", 502, "error.catalog.upstream");
  }
  const contentLength = Number(response.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_RESPONSE_BYTES) {
    await response.body?.cancel().catch(() => void 0);
    throw catalogError("skills.sh search response is too large", 502, "error.catalog.response");
  }
  const chunks = [];
  let size = 0;
  const reader = response.body?.getReader();
  if (reader) {
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > MAX_RESPONSE_BYTES) {
          throw catalogError("skills.sh search response is too large", 502, "error.catalog.response");
        }
        chunks.push(value);
      }
    } catch (error) {
      await reader.cancel().catch(() => void 0);
      if (error instanceof Error && "code" in error && error.code === "error.catalog.response" && "statusCode" in error && error.statusCode === 502) throw error;
      throw catalogError("Invalid skills.sh search response or interrupted read", 502, "error.catalog.response");
    } finally {
      reader.releaseLock();
    }
  }
  const body = Buffer.concat(chunks, size).toString("utf8");
  let payload;
  try {
    payload = JSON.parse(body);
  } catch {
    throw catalogError("skills.sh returned invalid search results", 502, "error.catalog.response");
  }
  if (!payload || !Array.isArray(payload.skills)) {
    throw catalogError("skills.sh returned invalid search results", 502, "error.catalog.response");
  }
  const skills = [];
  const seen = /* @__PURE__ */ new Set();
  for (const candidate of payload.skills) {
    if (!candidate || typeof candidate !== "object") continue;
    const source = typeof candidate.source === "string" && candidate.source.split("/").length === 2 && candidate.source.split("/").every((part) => IDENTIFIER.test(part)) ? candidate.source : void 0;
    const skillId = typeof candidate.skillId === "string" && IDENTIFIER.test(candidate.skillId) ? candidate.skillId : void 0;
    const name = boundedString(candidate.name, 256);
    const id = boundedString(candidate.id, 768) || (source && skillId ? `${source}/${skillId}` : void 0);
    if (!id || !source || !skillId || !name || seen.has(id)) continue;
    const item = { id, source, skillId, name };
    if (typeof candidate.installs === "number" && Number.isSafeInteger(candidate.installs) && candidate.installs >= 0) {
      item.installs = candidate.installs;
    }
    skills.push(item);
    seen.add(id);
    if (skills.length >= MAX_RESULTS) break;
  }
  return { skills };
}
export {
  searchSkillsSh
};
