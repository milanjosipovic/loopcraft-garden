import { methodsAndLoopsModule } from "./methods-and-loops/index.js";

// Modular registry: future Scrimba modules (e.g., Async JS, CSS Grid, React)
// can be added right here without changing the platform UI.
export const MODULES = [methodsAndLoopsModule];

export function getModuleById(id) {
  return MODULES.find((m) => m.id === id) || MODULES[0];
}
