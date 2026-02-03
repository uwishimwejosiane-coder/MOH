const moodleBaseUrl = import.meta.env.VITE_MOODLE_BASE_URL;

if (import.meta.env.DEV && !moodleBaseUrl) {
  throw new Error("VITE_MOODLE_BASE_URL is missing. Add it to .env.local for development.");
}

export const env = {
  moodleBaseUrl
};
