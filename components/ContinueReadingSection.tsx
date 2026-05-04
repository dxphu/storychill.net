"use client";

import Image from "next/image";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { useReadingHistory } from "@/hooks/useReadingHistory";

export function ContinueReadingSection() {
  const { hydrated, history } = useReadingHistory();

  if (!hydrated) {
    return (
      <section className="mb-10">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-500">Continue reading</h2>
        <p className="text-sm text-zinc-500">Loading your shelf…</p>
      </section>
    );
  }

  if (history.length === 0) {
    return (
      <section className="mb-10">
        <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-zinc-500">
          <BookOpen className="h-4 w-4" aria-hidden />
          Continue reading
        </h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Open any chapter and we will remember your place on this device.
        </p>
      </section>
    );
  }

  return (
    <section className="mb-10">
      <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-zinc-500">
        <BookOpen className="h-4 w-4" aria-hidden />
        Continue reading
      </h2>
      <ul className="space-y-3">
        {history.map((h) => (
          <li key={h.storyId}>
            <Link
              href={`/${h.storySlug}/${h.chapterNumber}`}
              className="flex gap-3 rounded-lg border border-zinc-200 bg-white p-3 transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
            >
              <div className="relative h-16 w-12 shrink-0 overflow-hidden rounded bg-zinc-200 dark:bg-zinc-800">
                {h.imageUrl ? (
                  <Image
                    src={h.imageUrl}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="48px"
                    unoptimized
                  />
                ) : null}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{h.title}</p>
                <p className="text-sm text-zinc-500">Chapter {h.chapterNumber}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
