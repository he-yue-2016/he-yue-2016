import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="flex items-center justify-between border-b border-neutral-200 pb-4 dark:border-neutral-800">
      <Link
        href="/"
        className="font-sans text-lg font-bold tracking-tight text-neutral-900 transition-colors hover:text-blue-600 dark:text-neutral-100 dark:hover:text-blue-400"
      >
        阮一峰的网络日志
      </Link>
      <nav className="flex items-center gap-5">
        <Link
          href="/"
          className="font-sans text-sm text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
        >
          首页
        </Link>
        <Link
          href="/about"
          className="font-sans text-sm text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
        >
          关于
        </Link>
        <ThemeToggle />
      </nav>
    </header>
  );
}
