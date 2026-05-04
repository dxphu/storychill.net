export type StoryStatus = "ongoing" | "completed";

export type StoryRow = {
  id: string;
  title: string;
  slug: string;
  image_url: string | null;
  description: string | null;
  status: StoryStatus;
  author: string | null;
  updated_at: string;
};

export type ChapterRow = {
  id: string;
  story_id: string;
  chapter_number: number;
  title: string | null;
  content: string | null;
  images_url: string[] | null;
  created_at: string;
};
