import { createHttpClient } from "../../core/http/client.js";
import { env } from "../../core/env/env.js";
import { log } from "../../core/logging/logger.js";
import { moodleEndpoints } from "./moodleEndpoints.js";
import {
  normalizeAssignments,
  normalizeCourses,
  normalizeGrades,
  normalizeProfile
} from "./moodleSchemas.js";
import {
  mapAssignments,
  mapCourses,
  mapGrades,
  mapProfile
} from "./moodleMappers.js";

const moodleHttp = createHttpClient({
  baseURL: env.moodleBaseUrl
});

const inFlight = new Map();

const getWsFunction = (endpoint) => {
  try {
    return new URL(endpoint, "http://local").searchParams.get("wsfunction") || "unknown";
  } catch {
    return "unknown";
  }
};

const serializeParams = (endpoint) => {
  try {
    const url = new URL(endpoint, "http://local");
    const entries = Array.from(url.searchParams.entries()).sort(([a], [b]) =>
      a.localeCompare(b)
    );
    return entries.map(([key, value]) => `${key}=${value}`).join("&");
  } catch {
    return "";
  }
};

const nowMs = () => {
  if (typeof performance !== "undefined" && typeof performance.now === "function") {
    return performance.now();
  }
  return Date.now();
};

async function requestMoodle(endpoint, normalize, map) {
  const wsfunction = getWsFunction(endpoint);
  const key = `${wsfunction}|${serializeParams(endpoint)}`;
  const existing = inFlight.get(key);
  if (existing) {
    return existing;
  }

  const startedAt = nowMs();
  log.info("moodle.request.start", { wsfunction });

  const requestPromise = moodleHttp
    .get(endpoint)
    .then((response) => {
      const normalized = normalize(response.data);
      const mapped = map(normalized);
      const durationMs = Math.round(nowMs() - startedAt);
      log.info("moodle.request.success", { wsfunction, durationMs });
      return mapped;
    })
    .catch((err) => {
      const durationMs = Math.round(nowMs() - startedAt);
      log.error("moodle.request.failure", {
        wsfunction,
        durationMs,
        message: err?.message
      });
      throw err;
    })
    .finally(() => {
      inFlight.delete(key);
    });

  inFlight.set(key, requestPromise);
  return requestPromise;
}

export async function getMyCourses() {
  return requestMoodle(moodleEndpoints.myCourses(), normalizeCourses, mapCourses);
}

export async function getAssignments() {
  return requestMoodle(
    moodleEndpoints.assignments(),
    normalizeAssignments,
    mapAssignments
  );
}

export async function getGrades() {
  return requestMoodle(moodleEndpoints.grades(), normalizeGrades, mapGrades);
}

export async function getProfile() {
  return requestMoodle(moodleEndpoints.profile(), normalizeProfile, mapProfile);
}
