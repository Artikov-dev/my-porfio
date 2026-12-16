import { useSyncExternalStore } from 'react';

// What the music player is doing, shared with the footer ("Now playing …")
interface NowPlaying {
  playing: boolean;
  title: string | null;
}

let state: NowPlaying = { playing: false, title: null };
const listeners = new Set<() => void>();

export const setNowPlaying = (next: Partial<NowPlaying>) => {
  state = { ...state, ...next };
  listeners.forEach((notify) => notify());
};

export const useNowPlaying = () =>
  useSyncExternalStore(
    (notify) => {
      listeners.add(notify);
      return () => listeners.delete(notify);
    },
    () => state,
    () => state
  );
