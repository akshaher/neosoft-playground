
import ModalBackdrop from "@/components/Modal-backdrop";
import { getNewsItem } from "@/lib/news";
import { notFound} from "next/navigation";

export default async function InterceptImagePage({ params }) {  
  const slug = params.newsslug;
  const newsItem = await getNewsItem(slug);

  if (!newsItem) {
    notFound();
  }

  return (
    <>
    <ModalBackdrop/>
      <dialog className="modal" open>
        <div className="fullscreen-image">
          <img src={`/images/news/${newsItem.image}`} alt={newsItem.title} />
        </div>
      </dialog>
    </>
  );
}
