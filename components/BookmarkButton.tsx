"use client";

import { Bookmark } from "lucide-react";
import { useReadingHistory } from "@/hooks/useReadingHistory";

export function BookmarkButton({ storyId }: { storyId: string }) {
  const { hydrated, isBookmarked, toggleBookmark } = useReadingHistory();
  const on = isBookmarked(storyId);

  if (!hydrated) {
    return (
      <button type="button" disabled className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-3 py-2 text-sm text-zinc-400 dark:border-zinc-800">
        <Bookmark className="h-4 w-4" aria-hidden />
        Bookmark
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => toggleBookmark(storyId)}
      className={
        on
          ? "inline-flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-100"
          : "inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-medium dark:border-zinc-800 dark:bg-zinc-900"
      }
      aria-pressed={on}
    >
      <Bookmark className="h-4 w-4" aria-hidden fill={on ? "currentColor" : "none"} />
      {on ? "Bookmarked" : "Bookmark"}
    </button>
  );
}
