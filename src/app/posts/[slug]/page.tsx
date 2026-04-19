import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getMockPostByNumber } from "@/lib/mock";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getMockPostByNumber(Number(slug));

  if (!post) {
    return {
      title: "文章未找到",
      description: "请求的文章不存在",
    };
  }

  return {
    title: post.title,
    description: post.excerpt.slice(0, 100),
  };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getMockPostByNumber(Number(slug));

  if (!post) {
    notFound();
  }

  const formattedDate = post.createdAt.slice(0, 10);

  return (
    <article>
      <header className="mb-8">
        <h1 className="font-sans text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
          {post.title}
        </h1>
        <div className="mt-3 flex items-center gap-3">
          <time
            dateTime={post.createdAt}
            className="font-sans text-sm tabular-nums text-neutral-400 dark:text-neutral-500"
          >
            {formattedDate}
          </time>
          {post.labels.map((label) => (
            <span
              key={label.id}
              className="inline-block rounded px-1.5 py-0.5 font-sans text-xs leading-none"
              style={{
                color: `#${label.color}`,
                backgroundColor: `#${label.color}15`,
              }}
            >
              {label.name}
            </span>
          ))}
        </div>
      </header>

      <div className="border-t border-neutral-200 pt-6 dark:border-neutral-800">
        <MarkdownRenderer content={post.body} />
      </div>

      <footer className="mt-10 border-t border-neutral-200 pt-6 dark:border-neutral-800">
        <Link
          href={post.htmlUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded border border-neutral-300 px-4 py-2 font-sans text-sm text-neutral-600 transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-neutral-600 dark:text-neutral-400 dark:hover:border-blue-400 dark:hover:text-blue-400"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
          </svg>
          在 GitHub 参与讨论
        </Link>
      </footer>
    </article>
  );
}
