import { seedSnapshot } from "./seed";

export async function getInitialPublishedSnapshot() {
  return structuredClone(seedSnapshot);
}
