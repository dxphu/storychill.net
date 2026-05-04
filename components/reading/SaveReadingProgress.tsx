"use client";

import { useEffect } from "react";
import { useReadingHistory } from "@/hooks/useReadingHistory";

type Props = {
  storyId: string;
  storySlug: string;
  title: string;
  imageUrl: string | null;
  chapterNumber: number;
};

/** Persists the current chapter to LocalStorage on mount (auto-save). */
export function SaveReadingProgress({ storyId, storySlug, title, imageUrl, chapterNumber }: Props) {
  const { updateProgress } = useReadingHistory();

  useEffect(() => {
    updateProgress({ storyId, storySlug, title, imageUrl, chapterNumber });
  }, [chapterNumber, imageUrl, storyId, storySlug, title, updateProgress]);

  return null;
}
