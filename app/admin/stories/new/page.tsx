import Link from "next/link";
import { createStoryAction } from "@/app/admin/actions";

export default function NewStoryPage() {
  return (
    <div>
      <div className="mb-6">
        <Link href="/admin/stories" className="text-sm text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200">
          ← Back to stories
        </Link>
        <h1 className="mt-2 text-2xl font-bold">New story</h1>
      </div>
      <form action={createStoryAction} className="max-w-xl space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="title">
            Title
          </label>
          <input id="title" name="title" required className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="slug">
            Slug (optional)
          </label>
          <input id="slug" name="slug" placeholder="auto from title" className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="image_url">
            Cover image URL
          </label>
          <input id="image_url" name="image_url" className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="description">
            Description
          </label>
          <textarea id="description" name="description" rows={4} className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="author">
            Author
          </label>
          <input id="author" name="author" className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium" htmlFor="status">
            Status
          </label>
          <select id="status" name="status" className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900">
            <option value="ongoing">ongoing</option>
            <option value="completed">completed</option>
          </select>
        </div>
        <button type="submit" className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900">
          Create story
        </button>
      </form>
    </div>
  );
}
