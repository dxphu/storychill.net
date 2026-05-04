import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChapterView } from "@/components/reading/ChapterView";
import { SaveReadingProgress } from "@/components/reading/SaveReadingProgress";
import { StickyChapterNav } from "@/components/reading/StickyChapterNav";
import { createPublicClient } from "@/lib/supabase/public";
import type { ChapterRow, StoryRow } from "@/lib/types";

export const revalidate = 60;

type Props = { params: { storySlug: string; chapterNumber: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = decodeURIComponent(params.storySlug);
  const num = parseFloat(params.chapterNumber);
  if (!Number.isFinite(num)) return { title: "Chapter" };

  try {
    const supabase = createPublicClient();
    const { data: story } = await supabase.from("stories").select("*").eq("slug", slug).maybeSingle();
    const s = story as StoryRow | null;
    if (!s) return { title: "Chapter" };

    const { data: chapter } = await supabase
      .from("chapters")
      .select("title, chapter_number")
      .eq("story_id", s.id)
      .eq("chapter_number", num)
      .maybeSingle();

    const ch = chapter as Pick<ChapterRow, "title" | "chapter_number"> | null;
    const chLabel = ch ? `Chapter ${ch.chapter_number}${ch.title ? `: ${ch.title}` : ""}` : `Chapter ${num}`;
    const title = `${s.title} — ${chLabel}`;
    const description = s.description?.slice(0, 155) ?? `Read ${chLabel} of ${s.title}.`;

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        type: "article",
        images: s.image_url ? [{ url: s.image_url, alt: s.title }] : undefined,
      },
      twitter: {
        title,
        description,
        card: s.image_url ? "summary_large_image" : "summary",
        images: s.image_url ? [s.image_url] : undefined,
      },
    };
  } catch {
    return { title: "Chapter" };
  }
}

export default async function ChapterPage({ params }: Props) {
  const slug = decodeURIComponent(params.storySlug);
  const num = parseFloat(params.chapterNumber);
  if (!Number.isFinite(num)) notFound();

  const supabase = createPublicClient();
  const { data: storyData } = await supabase.from("stories").select("*").eq("slug", slug).maybeSingle();
  if (!storyData) notFound();
  const story = storyData as StoryRow;

  const { data: chapterData } = await supabase
    .from("chapters")
    .select("*")
    .eq("story_id", story.id)
    .eq("chapter_number", num)
    .maybeSingle();
  if (!chapterData) notFound();
  const chapter = chapterData as ChapterRow;

  const { data: navChapters } = await supabase
    .from("chapters")
    .select("chapter_number, title")
    .eq("story_id", story.id)
    .order("chapter_number", { ascending: true });

  return (
    <div className="pb-24">
      <SaveReadingProgress
        storyId={story.id}
        storySlug={story.slug}
        title={story.title}
        imageUrl={story.image_url}
        chapterNumber={chapter.chapter_number}
      />

      <div className="mb-6">
        <h1 className="text-lg font-semibold leading-snug">{story.title}</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Chapter {chapter.chapter_number}
          {chapter.title ? ` — ${chapter.title}` : ""}
        </p>
      </div>

      <ChapterView chapter={chapter} />

      <StickyChapterNav storySlug={story.slug} chapters={(navChapters ?? []) as { chapter_number: number; title: string | null }[]} current={chapter.chapter_number} />
    </div>
  );
}
