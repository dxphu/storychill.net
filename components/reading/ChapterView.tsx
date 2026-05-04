import type { ChapterRow } from "@/lib/types";

export function ChapterView({ chapter }: { chapter: ChapterRow }) {
  const images = chapter.images_url?.filter(Boolean) ?? [];

  if (images.length > 0) {
    return (
      <article className="space-y-2">
        {images.map((src, i) => (
          <figure key={`${src}-${i}`} className="overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" className="mx-auto w-full max-w-2xl object-contain" loading="lazy" decoding="async" />
          </figure>
        ))}
      </article>
    );
  }

  const text = chapter.content?.trim();
  if (!text) {
    return <p className="text-sm text-zinc-500">This chapter has no content yet.</p>;
  }

  return (
    <article className="max-w-none space-y-4 whitespace-pre-wrap text-[1.05rem] leading-relaxed text-zinc-800 dark:text-zinc-100">
      {text.split("\n\n").map((para, i) => (
        <p key={i}>{para}</p>
      ))}
    </article>
  );
}
