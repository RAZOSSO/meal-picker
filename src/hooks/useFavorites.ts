"use client";

import { useCallback, useSyncExternalStore } from "react";

const STORAGE_KEY = "meal-picker:favorites";
const EMPTY: string[] = [];
const listeners = new Set<() => void>();

let cacheRaw: string | null | undefined = undefined;
let cacheIds: string[] = EMPTY;

function parseFavorites(raw: string | null): string[] {
  if (!raw) return EMPTY;
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return EMPTY;
    return parsed.filter((id): id is string => typeof id === "string");
  } catch {
    return EMPTY;
  }
}

function emitChange() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      cacheRaw = undefined;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): string[] {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw === cacheRaw) return cacheIds;
  cacheRaw = raw;
  cacheIds = parseFavorites(raw);
  return cacheIds;
}

function getServerSnapshot(): string[] {
  return EMPTY;
}

function writeFavorites(ids: string[]) {
  const raw = JSON.stringify(ids);
  window.localStorage.setItem(STORAGE_KEY, raw);
  cacheRaw = raw;
  cacheIds = ids;
  emitChange();
}

export function useFavorites() {
  const favoriteIds = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const isFavorite = useCallback(
    (id: string) => favoriteIds.includes(id),
    [favoriteIds],
  );

  const toggleFavorite = useCallback(
    (id: string) => {
      const next = favoriteIds.includes(id)
        ? favoriteIds.filter((item) => item !== id)
        : [...favoriteIds, id];
      writeFavorites(next);
    },
    [favoriteIds],
  );

  const removeFavorite = useCallback(
    (id: string) => {
      writeFavorites(favoriteIds.filter((item) => item !== id));
    },
    [favoriteIds],
  );

  return {
    favoriteIds,
    isFavorite,
    toggleFavorite,
    removeFavorite,
  };
}
