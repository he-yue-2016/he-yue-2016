"use client";

import React, { useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";

export function MarkdownRenderer({ content }: { content: string }) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("highlight.js/styles/github-dark.css").then(() => {});
    }
  }, []);

  return (
    <div ref={contentRef} className="markdown-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          h1: ({ children }) => (
            <h1 className="font-sans text-2xl font-bold tracking-tight text-neutral-900 mt-10 mb-4 dark:text-neutral-100">
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="font-sans text-xl font-bold tracking-tight text-neutral-900 mt-8 mb-3 dark:text-neutral-100">
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="font-sans text-lg font-semibold tracking-tight text-neutral-900 mt-6 mb-2 dark:text-neutral-100">
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="font-serif text-base leading-relaxed text-neutral-700 my-4 dark:text-neutral-300">
              {children}
            </p>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline transition-colors hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
            >
              {children}
            </a>
          ),
          code: ({ className, children, ...props }) => {
            const isInline = !className;
            if (isInline) {
              return (
                <code
                  className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-sm text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200"
                  {...props}
                >
                  {children}
                </code>
              );
            }
            return (
              <code className={className} {...props}>
                {children}
              </code>
            );
          },
          pre: ({ children }) => (
            <pre className="my-4 overflow-x-auto rounded-lg bg-neutral-950 p-4 text-sm leading-relaxed text-neutral-200">
              {children}
            </pre>
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-neutral-300 pl-4 italic text-neutral-500 my-4 dark:border-neutral-600 dark:text-neutral-400">
              {children}
            </blockquote>
          ),
          ul: ({ children }) => (
            <ul className="ml-6 my-4 list-disc space-y-1 font-serif text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="ml-6 my-4 list-decimal space-y-1 font-serif text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
              {children}
            </ol>
          ),
          li: ({ children }) => <li>{children}</li>,
          hr: () => (
            <hr className="my-8 border-neutral-200 dark:border-neutral-700" />
          ),
          img: ({ src, alt }) => (
            <img
              src={src}
              alt={alt ?? ""}
              className="mx-auto my-6 max-w-full rounded-lg"
            />
          ),
          table: ({ children }) => (
            <div className="my-4 overflow-x-auto">
              <table className="min-w-full border-collapse border border-neutral-200 text-sm dark:border-neutral-700">
                {children}
              </table>
            </div>
          ),
          th: ({ children }) => (
            <th className="border border-neutral-200 px-3 py-2 font-sans font-semibold text-left text-neutral-900 dark:border-neutral-700 dark:text-neutral-100">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="border border-neutral-200 px-3 py-2 font-serif text-neutral-700 dark:border-neutral-700 dark:text-neutral-300">
              {children}
            </td>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
