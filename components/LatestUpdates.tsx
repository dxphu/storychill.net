import Image from "next/image";
import Link from "next/link";
import type { StoryRow } from "@/lib/types";
import { Sparkles } from "lucide-react";

function formatUpdated(iso: string) {
  try {
    return new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(new Date(iso));
  } catch {
    return "";
  }
}

export function LatestUpdates({ stories }: { stories: StoryRow[] }) {
  return (
    <section>
      <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-zinc-500">
        <Sparkles className="h-4 w-4" aria-hidden />
        Latest updates
      </h2>
      {stories.length === 0 ? (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">No stories yet. Add some in the admin dashboard.</p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {stories.map((s) => (
            <li key={s.id}>
              <Link
                href={`/${s.slug}`}
                className="group flex gap-3 overflow-hidden rounded-xl border border-zinc-200 bg-white p-3 transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
              >
                <div className="relative h-24 w-16 shrink-0 overflow-hidden rounded-md bg-zinc-200 dark:bg-zinc-800">
                  {s.image_url ? (
                    <Image
                      src={s.image_url}
                      alt=""
                      fill
                      className="object-cover transition group-hover:scale-[1.02]"
                      sizes="64px"
                      unoptimized
                    />
                  ) : null}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 font-semibold leading-snug">{s.title}</p>
                  <p className="mt-1 text-xs text-zinc-500">Updated {formatUpdated(s.updated_at)}</p>
                  <p className="mt-1 text-xs capitalize text-zinc-500">{s.status}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
