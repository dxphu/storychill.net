import Link from "next/link";
import { PenLine, Library } from "lucide-react";

export default function AdminHomePage() {
  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold">Dashboard</h1>
      <p className="mb-8 text-sm text-zinc-600 dark:text-zinc-400">Manage stories and chapters. Mutations use the Supabase service role on the server.</p>
      <ul className="grid gap-4 sm:grid-cols-2">
        <li>
          <Link
            href="/admin/stories"
            className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4 transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
          >
            <Library className="h-8 w-8 text-zinc-500" aria-hidden />
            <div>
              <p className="font-semibold">Stories</p>
              <p className="text-xs text-zinc-500">List, add, and edit</p>
            </div>
          </Link>
        </li>
        <li>
          <Link
            href="/admin/stories/new"
            className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4 transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
          >
            <PenLine className="h-8 w-8 text-zinc-500" aria-hidden />
            <div>
              <p className="font-semibold">New story</p>
              <p className="text-xs text-zinc-500">Create metadata</p>
            </div>
          </Link>
        </li>
      </ul>
    </div>
  );
}
