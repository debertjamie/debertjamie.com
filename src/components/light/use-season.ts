import { useSyncExternalStore } from "react";
import { getActiveSeason } from "@/src/lib/seasons";

const subscribe = () => () => {};
const read = () => getActiveSeason(new Date(), window.location.search);

// A preview (?season=) is only known in the browser, so the server renders no season.
export const useSeason = () => useSyncExternalStore(subscribe, read, () => null);
