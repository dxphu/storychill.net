import Link from "next/link";
import { notFound } from "next/navigation";
import { updateStoryAction } from "@/app/admin/actions";
import { createAdminClient } from "@/lib/supabase/admin";
import type { StoryRow } from "@/lib/types";

export const dynamic = "force-dynamic";

type Props = { params: { id: string } };

export default async function EditStoryPage({ params }: Props) {
  const supabase = createAdminClient();
  const { data, error } = await supabase.from("stories").select("*").eq("id", params.id).maybeSingle();
  if (error || !data) notFound();
  const story = data as StoryRow;

  return (
    <div>
      <div className="mb-6">
        <Link href="/admin/stories" className="text-sm text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200">
          ← Back to stories
        </Link>
        <h1 className="mt-2 text-2xl font-bold">Edit story</h1>
      </div>
      <form action={updateStoryAction} className="max-w-xl space-y-4">
        <input type="hidden" name="id" value={story.id} />
        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="title">
            Title
          </label>
          <input
            id="title"
            name="title"
            required
            defaultValue={story.title}
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="slug">
            Slug
          </label>
          <input
            id="slug"
            name="slug"
            defaultValue={story.slug}
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="image_url">
            Cover image URL
          </label>
          <input
            id="image_url"
            name="image_url"
            defaultValue={story.image_url ?? ""}
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="description">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            defaultValue={story.description ?? ""}
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="author">
            Author
          </label>
          <input
            id="author"
            name="author"
            defaultValue={story.author ?? ""}
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="status">
            Status
          </label>
          <select
            id="status"
            name="status"
            defaultValue={story.status}
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900"
          >
            <option value="ongoing">ongoing</option>
            <option value="completed">completed</option>
          </select>
        </div>
        <div className="flex flex-wrap gap-3">
          <button type="submit" className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900">
            Save changes
          </button>
          <Link
            href={`/admin/stories/${story.id}/chapters/new`}
            className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-semibold dark:border-zinc-700"
          >
            Add chapter
          </Link>
          <Link href={`/${story.slug}`} className="rounded-lg border border-zinc-300 px-4 py-2 text-sm dark:border-zinc-700">
            View public page
          </Link>
        </div>
      </form>
    </div>
  );
}
