// Profile facts live in public/data/profile.json (served at /data/profile.json).
import type { ProfileSpec } from "../types/spec";
import { useJson } from "../utils/loadJson";

const PROFILE_URL = "/data/profile.json";

export function useProfile(): ProfileSpec | undefined {
  return useJson<ProfileSpec>(PROFILE_URL);
}
