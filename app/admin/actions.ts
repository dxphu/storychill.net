"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE_NAME, verifyAdminSession } from "@/lib/admin-session";
import { createAdminClient } from "@/lib/supabase/admin";
import { slugify } from "@/lib/slugify";

async function assertAdmin() {
  const token = cookies().get(COOKIE_NAME)?.value;
  if (!(await verifyAdminSession(token))) {
    throw new Error("Unauthorized");
  }
}

export async function createStoryAction(formData: FormData) {
  await assertAdmin();
  const title = String(formData.get("title") ?? "").trim();
  if (!title) throw new Error("Title required");
  const slugRaw = String(formData.get("slug") ?? "").trim();
  const slug = slugRaw ? slugify(slugRaw) : slugify(title);
  const image_url = String(formData.get("image_url") ?? "").trim() || null;
  const description = String(formData.get("description") ?? "").trim() || null;
  const status = (String(formData.get("status") ?? "ongoing") as "ongoing" | "completed") || "ongoing";
  const author = String(formData.get("author") ?? "").trim() || null;

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("stories")
    .insert({ title, slug, image_url, description, status, author })
    .select("id")
    .single();
  if (error) throw new Error(error.message);
  revalidatePath("/");
  revalidatePath("/admin/stories");
  redirect(`/admin/stories/${data.id}/edit`);
}

export async function updateStoryAction(formData: FormData) {
  await assertAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) throw new Error("Missing id");
  const title = String(formData.get("title") ?? "").trim();
  const slugRaw = String(formData.get("slug") ?? "").trim();
  const slug = slugRaw ? slugify(slugRaw) : slugify(title);
  const image_url = String(formData.get("image_url") ?? "").trim() || null;
  const description = String(formData.get("description") ?? "").trim() || null;
  const status = String(formData.get("status") ?? "ongoing") as "ongoing" | "completed";
  const author = String(formData.get("author") ?? "").trim() || null;

  const supabase = createAdminClient();
  const { error } = await supabase
    .from("stories")
    .update({ title, slug, image_url, description, status, author, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/");
  revalidatePath(`/admin/stories/${id}/edit`);
  revalidatePath(`/${slug}`);
}

function parseImageUrls(raw: string): string[] {
  return raw
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export async function createChapterAction(formData: FormData) {
  await assertAdmin();
  const story_id = String(formData.get("story_id") ?? "");
  const chapter_number = Number(formData.get("chapter_number"));
  const title = String(formData.get("title") ?? "").trim() || null;
  const content = String(formData.get("content") ?? "").trim() || null;
  const images_raw = String(formData.get("images_url") ?? "");
  const images_url = parseImageUrls(images_raw);

  if (!story_id) throw new Error("Missing story");
  if (!Number.isFinite(chapter_number)) throw new Error("Invalid chapter number");

  const supabase = createAdminClient();
  const { data: story } = await supabase.from("stories").select("slug").eq("id", story_id).maybeSingle();
  const { error } = await supabase.from("chapters").insert({
    story_id,
    chapter_number,
    title,
    content,
    images_url: images_url.length ? images_url : [],
  });
  if (error) throw new Error(error.message);
  revalidatePath("/");
  if (story?.slug) {
    revalidatePath(`/${story.slug}`);
    revalidatePath(`/${story.slug}/${chapter_number}`);
    redirect(`/${story.slug}/${chapter_number}`);
  }
  redirect("/admin/stories");
}

export async function getNextChapterNumber(storyId: string): Promise<number> {
  await assertAdmin();
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("chapters")
    .select("chapter_number")
    .eq("story_id", storyId)
    .order("chapter_number", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) throw new Error(error.message);
  const max = data?.chapter_number;
  if (typeof max === "number" && Number.isFinite(max)) return max + 1;
  return 1;
}
