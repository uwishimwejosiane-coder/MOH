export const defaultFlags = {
  demoFeature: false
};

export function isEnabled(flags, key) {
  if (!flags || !key) {
    return false;
  }
  return Boolean(flags[key]);
}
