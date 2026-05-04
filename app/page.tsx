import { ContinueReadingSection } from "@/components/ContinueReadingSection";
import { LatestUpdates } from "@/components/LatestUpdates";
import { createPublicClient } from "@/lib/supabase/public";
import type { StoryRow } from "@/lib/types";

export const revalidate = 60;

export default async function HomePage() {
  let stories: StoryRow[] = [];
  try {
    const supabase = createPublicClient();
    const { data } = await supabase.from("stories").select("*").order("updated_at", { ascending: false }).limit(24);
    stories = (data ?? []) as StoryRow[];
  } catch {
    stories = [];
  }

  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold tracking-tight">Discover stories</h1>
      <p className="mb-8 text-sm text-zinc-600 dark:text-zinc-400">
        Fast reading, sharp SEO, and no login. Your history stays on this device.
      </p>
      <ContinueReadingSection />
      <LatestUpdates stories={stories} />
    </div>
  );
}
