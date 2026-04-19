"use client";

import { useRouter, useSearchParams } from "next/navigation";

const PAGE_SIZE_OPTIONS = [5, 10, 20];

export function PageSizeSelector() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentSize = Number(searchParams.get("pageSize")) || 5;

  const handleSizeChange = (size: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("pageSize", size.toString());
    params.set("page", "1");
    router.push(`/?${params.toString()}`);
  };

  return (
    <div className="flex items-center gap-2">
      <span className="font-sans text-sm text-neutral-500 dark:text-neutral-400">
        每页显示
      </span>
      <select
        value={currentSize}
        onChange={(e) => handleSizeChange(Number(e.target.value))}
        className="rounded border border-neutral-300 bg-white px-2 py-1 font-sans text-sm text-neutral-700 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-300"
      >
        {PAGE_SIZE_OPTIONS.map((size) => (
          <option key={size} value={size}>
            {size}
          </option>
        ))}
      </select>
      <span className="font-sans text-sm text-neutral-500 dark:text-neutral-400">
        篇
      </span>
    </div>
  );
}
