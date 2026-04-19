import type { Metadata } from "next";
import { Inter, Noto_Serif_SC } from "next/font/google";
import { Header } from "@/components/Header";
import { Providers } from "./providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const notoSerifSC = Noto_Serif_SC({
  variable: "--font-noto-serif-sc",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "阮一峰的网络日志",
  description: "一个科技爱好者的博客，记录技术思考和每周分享",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="zh-CN"
      suppressHydrationWarning
      className={`${inter.variable} ${notoSerifSC.variable}`}
    >
      <body className="min-h-screen bg-white font-serif text-neutral-900 transition-colors dark:bg-neutral-900 dark:text-neutral-100">
        <Providers>
          <div className="mx-auto max-w-3xl px-6 py-8">
            <Header />
            <main className="mt-6">{children}</main>
            <footer className="mt-16 border-t border-neutral-200 pt-6 pb-8 dark:border-neutral-800">
              <p className="font-sans text-xs text-neutral-400 dark:text-neutral-500">
                © 2024 阮一峰的网络日志 · 使用 Next.js 和 GitHub Issues 构建
              </p>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}
