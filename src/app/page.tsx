import { getMockPosts } from "@/lib/mock";
import { PostItem } from "@/components/PostItem";
import { Pagination } from "@/components/Pagination";
import { PageSizeSelector } from "@/components/PageSizeSelector";
import { Suspense } from "react";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; pageSize?: string }>;
}) {
  const posts = await getMockPosts();
  const params = await searchParams;
  const currentPage = Number(params.page) || 1;
  const pageSize = Number(params.pageSize) || 5;

  const totalPages = Math.ceil(posts.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentPosts = posts.slice(startIndex, endIndex);

  return (
    <div className="mt-8">
      <section className="mb-8">
        <h1 className="font-sans text-xl font-bold text-neutral-900 dark:text-neutral-100">
          最新文章
        </h1>
      </section>
      <section>
        {currentPosts.map((post) => (
          <PostItem key={post.number} post={post} />
        ))}
      </section>
      <Suspense fallback={null}>
        <div className="mt-8 flex h-[36px] items-center justify-between">
          <div className="flex-1" />
          <Pagination currentPage={currentPage} totalPages={totalPages} />
          <PageSizeSelector />
        </div>
      </Suspense>
    </div>
  );
}
