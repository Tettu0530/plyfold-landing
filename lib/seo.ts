// Search and share metadata: the meta description per page, and the Open Graph image each page
// points to. The images are made by `pnpm og` (scripts/og.mts) into public/og/.
import type { Locale } from "./i18n.ts";
import type { FeatureSlug } from "./pages.ts";

export type PageKey = "home" | "agents" | "faq" | FeatureSlug;

/** For search results: about 120 to 155 characters in English, 70 to 110 in Japanese and Chinese. */
export const descriptions: Record<Locale, Record<Exclude<PageKey, "home">, string>> = {
  en: {
    compare:
      "Give one task to 2 to 4 coding agents, each in its own git worktree. Run your tests in every worktree, compare time, tokens and cost, and merge the pick.",
    workflows:
      "Let an agent delegate one task to another profile, run many sessions in parallel as a workflow, or give an orchestrator a goal with an Ultra Workflow.",
    sessions:
      "Run many agent sessions at once in split panes, grouped by repository with their status. Side chat, a task queue, and the agent's models, modes and commands.",
    remote:
      "Operate your Plyfold sessions from your phone or another of your computers, over your own Tailscale network. No account, no server run by Plyfold's makers.",
    "git-and-diffs":
      "Every session works in its own git worktree. Review the diff, comment on lines as one review, then commit, merge or open a pull request without leaving Plyfold.",
    "profiles-and-keys":
      "Keep several keys and logins for the same CLI as profiles: a work key, a personal subscription, a custom endpoint. Keys live in the OS credential store.",
    "built-in-tools":
      "Open the dev server the agent started, a terminal, or any file in the session's folder beside the conversation. Search contents, edit Markdown and ask about lines.",
    "open-artifact":
      "Plyfold includes Open Artifact: ask an agent to make a slide deck or a whiteboard, then browse and edit it in a pane next to the code.",
    plugins:
      "Add slash commands, API providers, hooks and issue sources to Plyfold with plugins. Scripts run in a sandbox, and permissions are shown before you install.",
    agents:
      "Use Claude Code, Codex, OpenCode and Antigravity in Plyfold over ACP: how each one starts and signs in, and how to add more agents from the ACP Registry.",
    faq: "Short answers about Plyfold: what the agents cost, where your keys go, whether you need the CLIs, what happens to your checkout, and which systems it runs on.",
  },
  ja: {
    compare:
      "同じ課題を 2〜4 つのコーディングエージェントに、それぞれ専用の git worktree で任せます。各 worktree でテストを走らせて、時間やトークン、費用を比べたうえで、選んだ候補をマージできます。",
    workflows:
      "エージェントは別のプロファイルに 1 件の作業を任せたり、ワークフローで多数のセッションを並列に動かしたりできます。Ultra ワークフローでは、目標を渡せば計画から任せられます。",
    sessions:
      "たくさんのエージェントのセッションを、分割したペインで同時に動かせます。セッションはリポジトリごとにまとまっていて、それぞれの状態もわかります。サイドチャットやタスクのキューも使えます。",
    remote:
      "スマホのブラウザや別のパソコンから、自分のパソコンで動く Plyfold のセッションを操作できます。つながるのは自分の Tailscale ネットワークの中だけです。Plyfold のアカウントは要りません。",
    "git-and-diffs":
      "各セッションは専用の git worktree で動きます。差分を読んで行にコメントを付けたら、まとめてレビューを送れます。コミット、マージ、プルリクエストの作成まで Plyfold の中で進められます。",
    "profiles-and-keys":
      "同じ CLI に、仕事用のキー、個人のサブスクリプション、カスタムのエンドポイントを、プロファイルとして分けて持てます。キーは OS の資格情報ストアに保存されます。",
    "built-in-tools":
      "エージェントが起動した dev サーバー、セッションのフォルダーで開くターミナル、エージェントが書いたファイルを、会話の隣のペインで開けます。",
    "open-artifact":
      "Plyfold は Open Artifact を内蔵しています。エージェントにスライドやホワイトボードを作らせて、コードの隣のペインで見たり編集したりできます。",
    plugins:
      "プラグインで、スラッシュコマンド、API プロバイダー、フック、issue の一覧を Plyfold に足せます。スクリプトはサンドボックスで動きます。権限はインストールの前に表示されます。",
    agents:
      "Claude Code、Codex、OpenCode、Antigravity を ACP で Plyfold から使えます。それぞれの起動とログインの方法、プロファイルの分け方、ACP Registry からの追加方法をまとめています。",
    faq: "エージェントの料金、キーの送り先、CLI が別に必要か、手元のファイルへの影響、対応 OS など、Plyfold についてよく聞かれることに短く答えます。",
  },
  "zh-CN": {
    compare:
      "把同一任务交给 2 到 4 个编程智能体，各自在独立的 git worktree 中工作。在每个 worktree 中运行测试，比较时间、token 和费用，再合并你选中的候选。",
    workflows:
      "智能体可以把一个任务委派给另一个配置文件，也可以用工作流并行运行许多会话。使用 Ultra 工作流时，只需给出目标，由编排智能体制定计划并检查结果。",
    sessions:
      "在可拆分的窗格中同时运行许多智能体会话，会话按仓库分组并显示状态。还有侧边对话、任务队列，以及智能体的模型、模式和斜杠命令。",
    remote:
      "用手机浏览器或另一台电脑操作 Plyfold 会话，只在你自己的 Tailscale 网络内连接。无需账号，也不经过 Plyfold 开发者的服务器。",
    "git-and-diffs":
      "每个会话都在独立的 git worktree 中工作。阅读差异、按行评论并作为一次审查发送，然后在 Plyfold 中提交、合并或创建拉取请求。",
    "profiles-and-keys":
      "为同一个 CLI 准备多个配置文件：工作用的密钥、个人订阅、自定义端点，互不混淆。密钥保存在操作系统的凭据存储中。",
    "built-in-tools":
      "在对话旁边的窗格中打开智能体启动的开发服务器、会话文件夹中的终端，或智能体写下的文件，查看结果时不必切换到别的应用。",
    "open-artifact": "Plyfold 内置 Open Artifact：让智能体制作幻灯片或白板，然后在代码旁边的窗格中浏览和编辑。",
    plugins: "用插件为 Plyfold 添加斜杠命令、API 提供商、钩子和 issue 列表。脚本在沙箱中运行，安装前会显示权限。",
    agents:
      "通过 ACP 在 Plyfold 中使用 Claude Code、Codex、OpenCode 和 Antigravity。介绍每个智能体的启动和登录方式、配置文件的划分，以及如何从 ACP Registry 添加更多智能体。",
    faq: "简短回答关于 Plyfold 的常见问题：智能体的费用、密钥发送到哪里、是否需要单独安装 CLI、对本地检出的影响，以及支持的操作系统。",
  },
};

const ogLocale: Record<Locale, string> = { en: "en_US", ja: "ja_JP", "zh-CN": "zh_CN" };

/** The file name of a page's image under public/og/<locale>/. */
export function ogFile(key: PageKey) {
  return key === "home" || key === "agents" || key === "faq" ? `${key}.png` : `features-${key}.png`;
}

/** Open Graph, Twitter and canonical fields for a page's `meta`. */
export function shareMeta(locale: Locale, key: PageKey, alt: string) {
  return {
    canonical: true as const,
    openGraph: {
      locale: ogLocale[locale],
      image: { url: `/og/${locale}/${ogFile(key)}`, width: 1200, height: 630, alt },
    },
    twitter: { card: "summary_large_image" as const },
  };
}

/** The docs share one image: the home page's. */
export function docMeta(locale: Locale, doc: { title: string; description: string }) {
  const { openGraph, ...rest } = shareMeta(locale, "home", "Plyfold");
  return { title: `${doc.title}: Plyfold`, description: doc.description, ...rest, openGraph };
}
