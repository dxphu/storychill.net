import Link from "next/link";
import { notFound } from "next/navigation";
import { createChapterAction, getNextChapterNumber } from "@/app/admin/actions";
import { createAdminClient } from "@/lib/supabase/admin";
import type { StoryRow } from "@/lib/types";

export const dynamic = "force-dynamic";

type Props = { params: { id: string } };

export default async function NewChapterPage({ params }: Props) {
  const supabase = createAdminClient();
  const { data, error } = await supabase.from("stories").select("*").eq("id", params.id).maybeSingle();
  if (error || !data) notFound();
  const story = data as StoryRow;

  const suggested = await getNextChapterNumber(story.id);

  return (
    <div>
      <div className="mb-6">
        <Link href={`/admin/stories/${story.id}/edit`} className="text-sm text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200">
          ← Back to story
        </Link>
        <h1 className="mt-2 text-2xl font-bold">New chapter</h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          {story.title} · suggested number <span className="font-mono font-semibold">{suggested}</span>
        </p>
      </div>

      <form action={createChapterAction} className="max-w-2xl space-y-4">
        <input type="hidden" name="story_id" value={story.id} />
        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="chapter_number">
            Chapter number
          </label>
          <input
            id="chapter_number"
            name="chapter_number"
            type="number"
            inputMode="decimal"
            step="any"
            required
            defaultValue={suggested}
            className="w-full max-w-xs rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="title">
            Chapter title (optional)
          </label>
          <input id="title" name="title" className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="content">
            Novel text (large field)
          </label>
          <textarea
            id="content"
            name="content"
            rows={16}
            placeholder="Paste chapter text for novels…"
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm leading-relaxed dark:border-zinc-700 dark:bg-zinc-900"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="images_url">
            Manga image URLs (comma or newline separated)
          </label>
          <textarea
            id="images_url"
            name="images_url"
            rows={8}
            placeholder={"https://cdn.example.com/p1.jpg,\nhttps://cdn.example.com/p2.jpg"}
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 font-mono text-xs leading-relaxed dark:border-zinc-700 dark:bg-zinc-900"
          />
          <p className="mt-1 text-xs text-zinc-500">If URLs are provided, the reader shows images and ignores novel text for display priority.</p>
        </div>
        <button type="submit" className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900">
          Publish chapter
        </button>
      </form>
    </div>
  );
}
