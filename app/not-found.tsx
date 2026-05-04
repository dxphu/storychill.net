import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-2xl font-bold">Not found</h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">That page does not exist or was removed.</p>
      <Link href="/" className="mt-6 inline-block text-sm font-semibold text-zinc-900 underline dark:text-zinc-100">
        Back home
      </Link>
    </div>
  );
}
