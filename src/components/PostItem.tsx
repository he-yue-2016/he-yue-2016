import Link from "next/link";
import { Post, Label } from "@/lib/types";

function formatDate(dateStr: string): string {
  return dateStr.slice(0, 10);
}

function truncateExcerpt(text: string, maxLen: number = 80): string {
  if (!text) return "";
  return text.length > maxLen ? text.slice(0, maxLen) + "……" : text;
}

export function PostItem({ post }: { post: Post }) {
  const showExcerpt = !!post.excerpt;

  return (
    <article className="border-b border-neutral-200 py-5 last:border-b-0 dark:border-neutral-800">
      <Link href={`/posts/${post.number}`} className="group block">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <h2 className="font-sans text-base font-medium text-neutral-900 transition-colors group-hover:text-blue-600 dark:text-neutral-100 dark:group-hover:text-blue-400">
              {post.title}
            </h2>
            {showExcerpt && (
              <p className="mt-1.5 font-serif text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
                {truncateExcerpt(post.excerpt)}
              </p>
            )}
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <time
                dateTime={post.createdAt}
                className="font-sans text-xs text-neutral-400 dark:text-neutral-500"
              >
                {formatDate(post.createdAt)}
              </time>
              {post.labels.map((label: Label) => (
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
          </div>
        </div>
      </Link>
    </article>
  );
}
