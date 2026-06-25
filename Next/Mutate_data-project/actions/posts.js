"use server";

import { uploadImage } from "@/lib/cloudinary";
import { storePost, updatePostLikeStatus } from "@/lib/posts";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createPost(prevState, formData) {
  const title = formData.get("title");
  const image = formData.get("image");
  const content = formData.get("content");

  console.log(title, content, image.size);

  let errors = [];

  if (!title || title.trim().length === 0) {
    errors.push("Title must be required.");
  }

  if (!content || content.trim().length === 0) {
    errors.push("Content must be required");
  }

  if (!image || image.size === 0) {
    errors.push("Image is required.");
  }

  if (errors.length > 0) {
    return { errors };
  }

  let imageUrl;

  try {
    imageUrl = await uploadImage(image);
  } catch (error) {
    throw new Error("Image upload failed, post was not creted");
  }

  await storePost({
    imageUrl: imageUrl,
    title,
    content,
    userId: 1,
  });

  redirect("/feed");
}



export async function togglePostLikeStatus(postId) {
    updatePostLikeStatus(postId,2);
    revalidatePath('/', 'layout');
}
