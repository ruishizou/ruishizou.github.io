// Publications live in public/data/publications.json (served at /data/publications.json).
import type { PubEntrySpec } from "../types/spec";
import { useJson } from "../utils/loadJson";

const PUBLICATIONS_URL = "/data/publications.json";

export function usePublications(): PubEntrySpec[] | undefined {
  return useJson<PubEntrySpec[]>(PUBLICATIONS_URL);
}
