export function formatDate(timestamp) {
  if (!timestamp) {
    return "-";
  }
  const date = new Date(timestamp * 1000 || timestamp);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric"
  }).format(date);
}
