import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-zinc-50 dark:bg-zinc-950">
      <div className="mx-auto max-w-3xl px-4 py-6">
        <div className="mb-6 flex items-center justify-between gap-3">
          <Link href="/admin" className="text-sm font-semibold">
            Admin
          </Link>
          <div className="flex gap-4 text-sm">
            <Link href="/" className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">
              Site
            </Link>
            <form action="/api/admin/logout" method="post">
              <button type="submit" className="text-zinc-600 hover:text-zinc-900 dark:text-zinc-400">
                Log out
              </button>
            </form>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
