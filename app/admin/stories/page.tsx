import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import type { StoryRow } from "@/lib/types";
import { Plus } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminStoriesPage() {
  const supabase = createAdminClient();
  const { data, error } = await supabase.from("stories").select("*").order("updated_at", { ascending: false });
  if (error) {
    return <p className="text-sm text-red-600">Failed to load stories: {error.message}</p>;
  }
  const stories = (data ?? []) as StoryRow[];

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Stories</h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">{stories.length} total</p>
        </div>
        <Link
          href="/admin/stories/new"
          className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-3 py-2 text-sm font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900"
        >
          <Plus className="h-4 w-4" aria-hidden />
          New story
        </Link>
      </div>
      {stories.length === 0 ? (
        <p className="text-sm text-zinc-600 dark:text-zinc-400">No stories yet.</p>
      ) : (
        <ul className="divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          {stories.map((s) => (
            <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 bg-white px-4 py-3 dark:bg-zinc-900">
              <div className="min-w-0">
                <p className="truncate font-medium">{s.title}</p>
                <p className="text-xs text-zinc-500">
                  /{s.slug} · {s.status}
                </p>
              </div>
              <div className="flex flex-wrap gap-2 text-sm">
                <Link href={`/${s.slug}`} className="rounded-md border border-zinc-200 px-2 py-1 dark:border-zinc-700">
                  View
                </Link>
                <Link href={`/admin/stories/${s.id}/edit`} className="rounded-md border border-zinc-200 px-2 py-1 dark:border-zinc-700">
                  Edit
                </Link>
                <Link
                  href={`/admin/stories/${s.id}/chapters/new`}
                  className="rounded-md bg-zinc-900 px-2 py-1 text-white dark:bg-zinc-100 dark:text-zinc-900"
                >
                  Add chapter
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
