"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, List } from "lucide-react";

export type ChapterNavItem = { chapter_number: number; title: string | null };

type Props = {
  storySlug: string;
  chapters: ChapterNavItem[];
  current: number;
};

export function StickyChapterNav({ storySlug, chapters, current }: Props) {
  const router = useRouter();
  const sorted = [...chapters].sort((a, b) => a.chapter_number - b.chapter_number);
  const idx = sorted.findIndex((c) => c.chapter_number === current);
  const prev = idx > 0 ? sorted[idx - 1] : null;
  const next = idx >= 0 && idx < sorted.length - 1 ? sorted[idx + 1] : null;

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-zinc-200 bg-white/95 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-8px_30px_rgba(0,0,0,0.06)] backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/95 dark:shadow-[0_-8px_30px_rgba(0,0,0,0.35)]"
      aria-label="Chapter navigation"
    >
      <div className="mx-auto flex max-w-3xl items-center gap-2 px-3">
        {prev ? (
          <Link
            href={`/${storySlug}/${prev.chapter_number}`}
            className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-zinc-100 px-2 py-3 text-sm font-medium text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
            prefetch
          >
            <ChevronLeft className="h-5 w-5 shrink-0" aria-hidden />
            <span className="truncate">Prev</span>
          </Link>
        ) : (
          <span className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-zinc-50 px-2 py-3 text-sm text-zinc-400 dark:bg-zinc-900 dark:text-zinc-600">
            <ChevronLeft className="h-5 w-5" aria-hidden />
            Prev
          </span>
        )}

        <div className="relative flex-[1.4]">
          <List className="pointer-events-none absolute left-2 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-zinc-500" aria-hidden />
          <label htmlFor="chapter-jump" className="sr-only">
            Jump to chapter
          </label>
          <select
            id="chapter-jump"
            className="w-full appearance-none rounded-lg border border-zinc-200 bg-white py-3 pl-9 pr-3 text-sm font-medium dark:border-zinc-700 dark:bg-zinc-900"
            value={String(current)}
            onChange={(e) => {
              const v = e.target.value;
              router.push(`/${storySlug}/${v}`);
            }}
          >
            {sorted.map((c) => (
              <option key={c.chapter_number} value={String(c.chapter_number)}>
                Ch. {c.chapter_number}
                {c.title ? ` — ${c.title}` : ""}
              </option>
            ))}
          </select>
        </div>

        {next ? (
          <Link
            href={`/${storySlug}/${next.chapter_number}`}
            className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-zinc-100 px-2 py-3 text-sm font-medium text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
            prefetch
          >
            <span className="truncate">Next</span>
            <ChevronRight className="h-5 w-5 shrink-0" aria-hidden />
          </Link>
        ) : (
          <span className="flex flex-1 items-center justify-center gap-1 rounded-lg bg-zinc-50 px-2 py-3 text-sm text-zinc-400 dark:bg-zinc-900 dark:text-zinc-600">
            Next
            <ChevronRight className="h-5 w-5" aria-hidden />
          </span>
        )}
      </div>
    </nav>
  );
}
