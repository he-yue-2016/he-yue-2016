import { Post } from "./types";

const MOCK_POSTS: Post[] = [
  {
    number: 1,
    title: "科技爱好者周刊：第 280 期",
    body: `# 科技爱好者周刊：第 280 期

这里记录每周值得分享的科技内容。

## 本周话题：AI 编程助手的未来

最近 AI 编程助手发展很快，从 GitHub Copilot 到 Claude，各种工具层出不穷。但我觉得，真正的 AI 编程助手应该做到以下几点：

1. 理解项目上下文，不只是当前文件
2. 能进行多步骤的复杂重构
3. 理解业务逻辑，不只是语法

## 工具推荐

### 1. Bun 1.0

Bun 是一个快速的 JavaScript 运行时，兼容 Node.js API。

\`\`\`javascript
const server = Bun.serve({
  port: 3000,
  fetch(req) {
    return new Response("Hello World!");
  },
});
\`\`\`

### 2. tldraw

一个开源的无限画布白板工具，支持多人协作。

> 好的工具应该让用户感觉不到它的存在。

### 3. SQLite 的新特性

SQLite 最近发布了 JSON 扩展，现在可以直接在 SQL 中操作 JSON 数据了。

## 文章

- [为什么优秀的程序员都爱写博客](https://example.com) - 分享是一种力量
- [2024 年前端技术回顾](https://example.com) - 从 React 到 Server Components
- [如何高效学习新技术](https://example.com) - 学习方法论

## 资源

- [开源项目推荐：10 个值得关注的 GitHub 仓库](https://example.com)
- [免费的设计资源合集](https://example.com)

## 其他

### 1. 有趣的发现

有人发现，用 Python 写递归函数时，如果递归深度超过 1000，就会抛出 \`RecursionError\`。这是因为 Python 默认限制了递归深度。

### 2. 一句话新闻

- Rust 1.75 发布，性能提升 20%
- TypeScript 5.4 支持新的类型推断
- Vite 6.0 正式版发布

---

欢迎投稿，请发邮件到 [example@email.com](mailto:example@email.com)`,
    labels: [
      { id: 1, name: "weekly", color: "0366d6" },
      { id: 2, name: "tech", color: "0075ca" },
    ],
    createdAt: "2024-12-15T08:00:00Z",
    htmlUrl: "https://github.com/example/blog/issues/1",
    excerpt: "这里记录每周值得分享的科技内容。本周话题：AI 编程助手的未来。最近 AI 编程助手发展很快，从 GitHub Copilot 到 Claude…",
  },
  {
    number: 2,
    title: "如何高效学习新技术",
    body: `# 如何高效学习新技术

作为程序员，学习新技术是必修课。今天分享我的一些学习方法。

## 1. 明确学习目标

在开始学习之前，先问自己：

- 我为什么要学这个？
- 它能解决我什么问题？
- 我需要学到什么程度？

## 2. 建立知识框架

不要一上来就写代码，先了解：

1. 这个技术解决什么问题？
2. 它的核心概念是什么？
3. 它和其他技术有什么区别？

## 3. 动手实践

> 纸上得来终觉浅，绝知此事要躬行。

最好的学习方式就是动手做一个小项目。比如学习 React，可以做一个 Todo List。

\`\`\`tsx
function TodoList() {
  const [todos, setTodos] = useState([]);
  
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}
\`\`\`

## 4. 输出倒逼输入

写博客、做分享、录视频，都是很好的输出方式。当你需要向别人解释一个概念时，你对它的理解会更深入。

## 总结

学习新技术的关键是：

- **目标明确**：知道自己要什么
- **框架先行**：先建立整体认知
- **动手实践**：做项目是最好的学习
- **持续输出**：教别人是最好的复习

希望这些方法对你有帮助！`,
    labels: [
      { id: 3, name: "learning", color: "28a745" },
      { id: 4, name: "career", color: "6f42c1" },
    ],
    createdAt: "2024-12-10T10:00:00Z",
    htmlUrl: "https://github.com/example/blog/issues/2",
    excerpt: "作为程序员，学习新技术是必修课。今天分享我的一些学习方法。明确学习目标，建立知识框架，动手实践，输出倒逼输入。",
  },
  {
    number: 3,
    title: "2024 年前端技术回顾与展望",
    body: `# 2024 年前端技术回顾与展望

又到年底了，是时候回顾一下今年前端领域的重要变化了。

## React Server Components 走向成熟

今年最大的变化莫过于 React Server Components（RSC）的广泛应用。Next.js 14、Remix 等框架都已经默认支持 RSC。

\`\`\`tsx
// 这是一个 Server Component
async function ProductPage({ id }: { id: string }) {
  const product = await db.products.find(id);
  return <Product product={product} />;
}
\`\`\`

RSC 的优势很明显：

- 减少客户端 JavaScript 体积
- 直接访问数据库和文件系统
- 更好的首屏加载性能

## TypeScript 5.x 的改进

TypeScript 今年发布了 5.0 到 5.4 多个版本，带来了：

1. **装饰器支持**：TC39 标准装饰器
2. **const 类型参数**：更精确的类型推断
3. **NoInfer 工具类型**：控制类型推断行为

## 构建工具的变革

Vite 已经成为前端项目的默认选择，而 Bun 的崛起也给构建工具带来了新的可能性。

| 工具 | 启动速度 | 热更新 | 生态 |
|------|----------|--------|------|
| Vite | 快 | 很快 | 丰富 |
| Bun | 很快 | 很快 | 发展中 |
| Webpack | 慢 | 一般 | 最丰富 |

## 展望 2025

我认为明年值得关注的是：

- **AI 辅助编程**：Copilot、Claude 等工具的进一步进化
- **边缘计算**：Cloudflare Workers、Vercel Edge 的普及
- **Web 组件**：原生 Web Components 的复兴

---

感谢阅读，欢迎在评论区分享你的看法。`,
    labels: [
      { id: 5, name: "frontend", color: "d73a4a" },
      { id: 6, name: "review", color: "e6e6e6" },
    ],
    createdAt: "2024-12-05T14:00:00Z",
    htmlUrl: "https://github.com/example/blog/issues/3",
    excerpt: "又到年底了，是时候回顾一下今年前端领域的重要变化了。React Server Components 走向成熟，TypeScript 5.x 的改进，构建工具的变革。",
  },
  {
    number: 4,
    title: "我的 VS Code 配置与插件推荐",
    body: `# 我的 VS Code 配置与插件推荐

作为每天使用 VS Code 的开发者，分享一下我的配置和常用插件。

## 主题

我使用的是 **One Dark Pro**，配色舒适，代码高亮清晰。

## 必装插件

### 1. ESLint

代码规范检查，配合 Prettier 使用效果更佳。

### 2. GitLens

查看每一行代码的 Git 历史，非常实用。

### 3. Error Lens

在代码行内直接显示错误信息，不用把鼠标移到波浪线上。

### 4. Tailwind CSS IntelliSense

Tailwind 用户必备，自动补全 class 名。

## 快捷键

几个我常用的快捷键：

- \`Cmd + P\`：快速打开文件
- \`Cmd + Shift + P\`：命令面板
- \`Cmd + D\`：选中下一个相同文本
- \`Option + 点击\`：多光标编辑

## settings.json 配置

\`\`\`json
{
  "editor.fontSize": 14,
  "editor.lineHeight": 24,
  "editor.fontFamily": "JetBrains Mono, Fira Code, monospace",
  "editor.fontLigatures": true,
  "editor.tabSize": 2,
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  }
}
\`\`\`

希望对你有帮助！`,
    labels: [
      { id: 7, name: "tools", color: "fbca04" },
      { id: 2, name: "tech", color: "0075ca" },
    ],
    createdAt: "2024-11-28T09:00:00Z",
    htmlUrl: "https://github.com/example/blog/issues/4",
    excerpt: "作为每天使用 VS Code 的开发者，分享一下我的配置和常用插件。主题、必装插件、快捷键、settings.json 配置。",
  },
  {
    number: 5,
    title: "科技爱好者周刊：第 279 期",
    body: `# 科技爱好者周刊：第 279 期

每周分享值得关注的科技动态。

## 本周话题：开源项目的可持续发展

开源项目如何盈利一直是个难题。最近看到一些新的模式：

1. **Open Core**：核心功能开源，高级功能收费
2. **SaaS 托管**：开源项目，但提供托管服务
3. **赞助模式**：GitHub Sponsors、Open Collective

## 工具推荐

### 1. Astro 4.0

Astro 发布了 4.0 版本，支持 View Transitions API，页面切换更流畅。

\`\`\`bash
npm create astro@latest
\`\`\`

### 2. shadcn/ui

一个很棒的 UI 组件库，不是 npm 包，而是可以直接复制到项目中的组件代码。

> 最好的组件库是让你拥有代码的组件库。

## 文章

- [为什么你应该写博客](https://example.com)
- [Docker 入门教程](https://example.com)
- [CSS Grid 完全指南](https://example.com)

## 资源

- [免费的编程书籍合集](https://example.com)
- [程序员常用的图标资源](https://example.com)

---

欢迎投稿，请发邮件到 [example@email.com](mailto:example@email.com)`,
    labels: [
      { id: 1, name: "weekly", color: "0366d6" },
      { id: 2, name: "tech", color: "0075ca" },
    ],
    createdAt: "2024-11-20T08:00:00Z",
    htmlUrl: "https://github.com/example/blog/issues/5",
    excerpt: "每周分享值得关注的科技动态。本周话题：开源项目的可持续发展。工具推荐：Astro 4.0、shadcn/ui。",
  },
  {
    number: 6,
    title: "为什么你应该写技术博客",
    body: `# 为什么你应该写技术博客

写技术博客是我做过最有价值的事情之一。今天聊聊为什么。

## 1. 整理思路

> 如果你不能简单地解释一件事，那说明你还没有真正理解它。

写博客的过程就是整理思路的过程。当你需要把一个模糊的想法变成清晰的文字时，你会发现自己对问题的理解更深了。

## 2. 建立个人品牌

在技术社区，一个好的博客比简历更有说服力。

- 面试时可以直接展示你的技术深度
- 更容易获得同行的认可
- 可能带来意想不到的机会

## 3. 帮助他人

你遇到的问题，别人也可能遇到。一篇好的教程可以节省很多人时间。

我曾经写过一篇关于 Webpack 配置的文章，到现在还有人在评论区感谢。

## 4. 记录成长

回头看几年前的文章，能看到自己的成长轨迹。这是一种很好的自我激励。

## 如何开始

1. **不要追求完美**：先写出来，再慢慢改
2. **保持频率**：每周或每月一篇，形成习惯
3. **选择平台**：GitHub Pages、Vercel、Notion 都可以
4. **坚持输出**：写多了自然就熟练了

## 总结

写技术博客的好处：

- 整理思路，加深理解
- 建立个人品牌
- 帮助他人，回馈社区
- 记录成长，自我激励

如果你还没有开始，现在就是最好的时机。`,
    labels: [
      { id: 4, name: "career", color: "6f42c1" },
      { id: 8, name: "writing", color: "c5def5" },
    ],
    createdAt: "2024-11-15T12:00:00Z",
    htmlUrl: "https://github.com/example/blog/issues/6",
    excerpt: "写技术博客是我做过最有价值的事情之一。整理思路、建立个人品牌、帮助他人、记录成长。如何开始：不要追求完美，保持频率。",
  },
];

export async function getMockPosts(): Promise<Post[]> {
  return MOCK_POSTS;
}

export async function getMockPostByNumber(number: number): Promise<Post | null> {
  const post = MOCK_POSTS.find((p) => p.number === number);
  return post ?? null;
}
