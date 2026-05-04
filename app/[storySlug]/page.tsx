import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookmarkButton } from "@/components/BookmarkButton";
import { createPublicClient } from "@/lib/supabase/public";
import type { ChapterRow, StoryRow } from "@/lib/types";
import { BookOpen } from "lucide-react";

export const revalidate = 60;

type Props = { params: { storySlug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = decodeURIComponent(params.storySlug);
  try {
    const supabase = createPublicClient();
    const { data } = await supabase.from("stories").select("*").eq("slug", slug).maybeSingle();
    const story = data as StoryRow | null;
    if (!story) return { title: "Story" };
    const title = story.title;
    const description = story.description?.slice(0, 160) ?? `Read ${story.title} online.`;
    return {
      title,
      description,
      openGraph: {
        title,
        description,
        type: "article",
        images: story.image_url ? [{ url: story.image_url, alt: story.title }] : undefined,
      },
      twitter: {
        title,
        description,
        card: story.image_url ? "summary_large_image" : "summary",
        images: story.image_url ? [story.image_url] : undefined,
      },
    };
  } catch {
    return { title: "Story" };
  }
}

export default async function StoryPage({ params }: Props) {
  const slug = decodeURIComponent(params.storySlug);
  const supabase = createPublicClient();

  const { data: storyData, error: storyError } = await supabase.from("stories").select("*").eq("slug", slug).maybeSingle();
  if (storyError || !storyData) notFound();
  const story = storyData as StoryRow;

  const { data: chaptersData } = await supabase
    .from("chapters")
    .select("id, chapter_number, title, created_at")
    .eq("story_id", story.id)
    .order("chapter_number", { ascending: true });

  const chapters = (chaptersData ?? []) as Pick<ChapterRow, "id" | "chapter_number" | "title" | "created_at">[];

  return (
    <div>
      <div className="mb-8 flex flex-col gap-6 sm:flex-row">
        <div className="relative mx-auto aspect-[3/4] w-40 shrink-0 overflow-hidden rounded-xl bg-zinc-200 shadow-sm dark:bg-zinc-800 sm:mx-0 sm:w-44">
          {story.image_url ? (
            <Image src={story.image_url} alt="" fill className="object-cover" sizes="176px" unoptimized />
          ) : null}
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-bold tracking-tight">{story.title}</h1>
          {story.author ? <p className="mt-1 text-sm text-zinc-500">By {story.author}</p> : null}
          <p className="mt-2 inline-flex rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium capitalize text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
            {story.status}
          </p>
          {story.description ? (
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{story.description}</p>
          ) : null}
          <div className="mt-4 flex flex-wrap gap-2">
            <BookmarkButton storyId={story.id} />
            {chapters[0] ? (
              <Link
                href={`/${story.slug}/${chapters[0].chapter_number}`}
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-3 py-2 text-sm font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
              >
                <BookOpen className="h-4 w-4" aria-hidden />
                Start reading
              </Link>
            ) : null}
          </div>
        </div>
      </div>

      <section>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-zinc-500">Chapters</h2>
        {chapters.length === 0 ? (
          <p className="text-sm text-zinc-600 dark:text-zinc-400">No chapters published yet.</p>
        ) : (
          <ol className="divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
            {chapters.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/${story.slug}/${c.chapter_number}`}
                  className="flex items-center justify-between gap-3 px-4 py-3 text-sm transition hover:bg-zinc-50 dark:hover:bg-zinc-900/60"
                >
                  <span className="font-medium">
                    Chapter {c.chapter_number}
                    {c.title ? <span className="ml-2 font-normal text-zinc-500">— {c.title}</span> : null}
                  </span>
                  <span className="shrink-0 text-xs text-zinc-400">Read</span>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}
