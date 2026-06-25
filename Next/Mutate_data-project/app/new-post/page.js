
import PostForm from "@/components/Post-form";
import { createPost } from "@/actions/posts";


export default function NewPostPage() {
  return <PostForm action={createPost}/>

}
