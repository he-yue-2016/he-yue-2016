export default function AboutPage() {
  return (
    <div className="mt-8">
      <h1 className="font-sans text-xl font-bold text-neutral-900 dark:text-neutral-100">
        关于
      </h1>
      <div className="mt-6 font-serif text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
        <p className="mb-4">
          这是一个科技爱好者的个人博客，记录技术思考和每周分享。
        </p>
        <p className="mb-4">
          博客使用 Next.js 和 GitHub Issues 构建，支持暗黑模式。
        </p>
        <p>
          如果你有任何问题或建议，欢迎通过 GitHub 联系我。
        </p>
      </div>
    </div>
  );
}
