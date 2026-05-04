"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

const HISTORY_KEY = "exty_reading_history";
const BOOKMARKS_KEY = "exty_reading_bookmarks";

export type ReadingHistoryItem = {
  storyId: string;
  storySlug: string;
  title: string;
  imageUrl: string | null;
  chapterNumber: number;
  updatedAt: number;
};

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

function normalizeHistory(list: unknown): ReadingHistoryItem[] {
  if (!Array.isArray(list)) return [];
  return list
    .map((x) => {
      if (!x || typeof x !== "object") return null;
      const o = x as Record<string, unknown>;
      const storyId = typeof o.storyId === "string" ? o.storyId : null;
      const storySlug = typeof o.storySlug === "string" ? o.storySlug : null;
      const title = typeof o.title === "string" ? o.title : null;
      const chapterNumber = typeof o.chapterNumber === "number" ? o.chapterNumber : Number(o.chapterNumber);
      if (!storyId || !storySlug || !title || Number.isNaN(chapterNumber)) return null;
      return {
        storyId,
        storySlug,
        title,
        imageUrl: typeof o.imageUrl === "string" ? o.imageUrl : null,
        chapterNumber,
        updatedAt: typeof o.updatedAt === "number" ? o.updatedAt : Date.now(),
      } satisfies ReadingHistoryItem;
    })
    .filter(Boolean) as ReadingHistoryItem[];
}

/** LocalStorage reading history + bookmarks for instant, no-login UX. */
export function useReadingHistory() {
  const [history, setHistoryState] = useState<ReadingHistoryItem[]>([]);
  const [bookmarks, setBookmarksState] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHistoryState(normalizeHistory(readJson(HISTORY_KEY, [])));
    setBookmarksState(readJson<string[]>(BOOKMARKS_KEY, []).filter((x) => typeof x === "string"));
    setHydrated(true);
  }, []);

  const getHistory = useCallback((): ReadingHistoryItem[] => history, [history]);

  /** Upsert by storyId; most recently read first. Stable callback (safe in effects). */
  const updateProgress = useCallback((item: Omit<ReadingHistoryItem, "updatedAt"> & { updatedAt?: number }) => {
    setHistoryState((prev) => {
      const now = item.updatedAt ?? Date.now();
      const row: ReadingHistoryItem = {
        storyId: item.storyId,
        storySlug: item.storySlug,
        title: item.title,
        imageUrl: item.imageUrl ?? null,
        chapterNumber: item.chapterNumber,
        updatedAt: now,
      };
      const rest = prev.filter((h) => h.storyId !== row.storyId);
      const next = [row, ...rest].slice(0, 50);
      writeJson(HISTORY_KEY, next);
      return next;
    });
  }, []);

  const removeFromHistory = useCallback((storyId: string) => {
    setHistoryState((prev) => {
      const next = prev.filter((h) => h.storyId !== storyId);
      writeJson(HISTORY_KEY, next);
      return next;
    });
  }, []);

  const isBookmarked = useCallback((storyId: string) => bookmarks.includes(storyId), [bookmarks]);

  const toggleBookmark = useCallback((storyId: string) => {
    setBookmarksState((prev) => {
      const next = prev.includes(storyId) ? prev.filter((id) => id !== storyId) : [storyId, ...prev];
      writeJson(BOOKMARKS_KEY, next);
      return next;
    });
  }, []);

  return useMemo(
    () => ({
      hydrated,
      history,
      bookmarks,
      getHistory,
      updateProgress,
      removeFromHistory,
      isBookmarked,
      toggleBookmark,
    }),
    [hydrated, history, bookmarks, getHistory, updateProgress, removeFromHistory, isBookmarked, toggleBookmark],
  );
}
