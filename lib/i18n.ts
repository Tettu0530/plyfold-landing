import { jaSpacing } from "./jaSpacing.ts";
// Nowaki routes locales but doesn't translate: the strings live here.
// Facts come from Plyfold's README.md / README.ja.md / README.zh-CN.md, CHANGELOG.md and docs/.
// The words inside the live demos are in lib/demo.ts.

export const locales = ["en", "ja", "zh-CN"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeLabels: Record<Locale, string> = {
  en: "English",
  ja: "日本語",
  "zh-CN": "简体中文",
};

export function toLocale(value: string | undefined | null): Locale {
  return (locales as readonly string[]).includes(value ?? "") ? (value as Locale) : defaultLocale;
}

/** A route path ("/", "/agents") in a locale: the default locale has no prefix. */
export function pathFor(path: string, locale: Locale): string {
  return locale === defaultLocale ? path : `/${locale}${path}`;
}

/** The home page's path for a locale. */
export function localeHome(locale: Locale): string {
  return pathFor("/", locale);
}

export type OS = "macos" | "linux" | "windows";

const en = {
  meta: {
    title: "Plyfold: run coding agents side by side",
    description:
      "A desktop app for running Claude Code, Codex, OpenCode and Antigravity side by side, each in its own git worktree, and merging the result that passes your tests.",
  },
  nav: {
    compare: "Compare",
    workflows: "Workflows",
    artifacts: "Artifacts",
    changelog: "Changelog",
    install: "Install",
    sections: "Sections",
    more: "Learn more",
    language: "Language",
    github: "Plyfold on GitHub",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  menu: {
    features: "Features",
    agents: "Agents",
    resources: "Resources",
    agentsMore: "Add more agents from the ACP Registry",
    agentsGuide: "All supported agents",
    resourceItems: [
      { icon: "book", title: "README", desc: "Overview, install and where data lives", href: "https://github.com/Tettu0530/plyfold#readme" },
      { icon: "fileText", title: "Agents and profiles", desc: "Built-in agents, keys and logins", href: "https://github.com/Tettu0530/plyfold/blob/main/docs/agents.md" },
      { icon: "workflow", title: "Workflows", desc: "How a workflow runs, and its script API", href: "https://github.com/Tettu0530/plyfold/blob/main/docs/workflows.md" },
      { icon: "puzzle", title: "Plugin guide", desc: "Write a plugin, with a reference", href: "https://github.com/Tettu0530/plyfold/blob/main/docs/plugin-guide.md" },
      { icon: "history", title: "Changelog", desc: "What shipped in each release", href: "https://github.com/Tettu0530/plyfold/blob/main/CHANGELOG.md" },
      { icon: "map", title: "Roadmap", desc: "What comes next", href: "https://github.com/Tettu0530/plyfold/blob/main/ROADMAP.md" },
    ],
    latestLabel: "Latest release",
    latestTitle: "0.28.1",
    latestDesc: "Ultra Workflow, the Needs you inbox, rewind and fork, and a new Git pane. Downloads for macOS, Windows and Linux.",
  },
  hero: {
    badge: "Ultra Workflow and the Needs you inbox",
    title: "Run coding agents side by side. Merge the one that passes.",
    lead: "A desktop app for Claude Code, Codex, OpenCode and Antigravity. Each agent works in its own git worktree; you run your tests in each and keep the result you pick.",
    download: "Download for macOS",
    source: "Source on GitHub",
    note: "MIT licensed. Linux in preview.",
    stagesLabel: "One task, from prompt to pull request",
    stages: [
      { name: "Run", body: "The same prompt, a worktree per agent.", alt: "Claude Code and Codex work on the same prompt side by side, each following its own plan" },
      { name: "Check", body: "Your tests in every worktree, then a verdict.", alt: "Two candidates compared: npm test and the type check pass in both worktrees, and the verdict picks candidate 1" },
      { name: "Combine", body: "Take the best hunks from each.", alt: "Combining two candidates: one hunk of cache.test.ts and docs/caching.md are picked, and both apply" },
      { name: "Ship", body: "Merge it, or open the pull request.", alt: "A pull request drafted from the comparison, pushed and opened, with its checks passed" },
    ],
  },
  compare: {
    title: "Same task. Several agents. Take the best hunks.",
    body: "Pick 2 to 4 profiles and give them one prompt. When both answers have something you want, combine them hunk by hunk. Plyfold tries your picks on a throwaway copy first, so conflicts show before anything is created.",
    points: [
      "Results are marked stale when the candidate changes",
      "Another agent can give a verdict, or review each candidate",
      "Create the pull request straight from the comparison",
    ],
    tryIt: "Try it: pick cache.ts and see it conflict.",
  },
  inbox: {
    title: "Many sessions. One place that needs you.",
    body: "Permission requests, questions, workflows to allow, errors and failed checks from every session arrive in one inbox. Answer there and stay where you are.",
    points: ["⌘⇧I opens it from anywhere", "Allow several requests of one kind at once, after you see the list", "On macOS, the Dock badge shows how many wait"],
  },
  workflows: {
    title: "Work too large for one conversation.",
    body: "When the steps are known, an agent writes a script that runs many sessions in parallel. When only the goal is known, an Ultra Workflow gives it to an orchestrator that plans, starts and checks the tasks.",
    points: [
      "Any profile and agent, not copies of the one that asked",
      "Nothing starts until you allow it",
      "Access stays inside each session's worktree, within the limits you set",
    ],
    kinds: "Kind of workflow",
  },
  artifacts: {
    title: "Decks and boards, beside the code.",
    before: "Ask an agent for a slide deck or a whiteboard with",
    after: ", then browse and edit it in the Artifacts pane. Artifacts are kept per session, apart from the worktree.",
    alt: "A slide deck artifact open in the Artifacts pane next to the session that made it",
  },
  plugins: {
    title: "Extend Plyfold with plugins, in a sandbox.",
    body: "Add slash commands, API providers, hooks for a session's moments, and lists of issues to start from. A plugin is one file you install from Settings or drop on the window.",
    points: [
      "No native code: scripts run in a QuickJS sandbox",
      "Permissions shown in plain words before you install",
      "A repository's plugin waits for your approval",
    ],
    label: "What a plugin can add",
    items: [
      { title: "Slash commands", body: "Prompt templates for the composer" },
      { title: "Providers", body: "API services for Claude Code, Codex and OpenCode, with models and usage" },
      { title: "Transforms", body: "Small functions that shape a provider's response" },
      { title: "Reports", body: "Test and lint output as counts and failures in Compare" },
      { title: "Hooks", body: "On turn end, merge, pull request, permission waits and branch status" },
      { title: "Integrations", body: "Declared hosts only; keys stay in the OS credential store" },
      { title: "Sources", body: "Start a session or a comparison from an issue" },
    ],
  },
  agents: {
    title: "Bring the CLIs you already use.",
    body: "Plyfold does not run its own agent loop. It launches the CLI over ACP, shows what it does, answers its permission requests and handles the git side.",
    adapter: "npx, ACP adapter",
    registry: "agy, ACP Registry",
    points: [
      "Several profiles per CLI, each with its own key",
      "Keys stay in the OS credential store",
      "More agents from the ACP Registry",
    ],
  },
  features: {
    title: "The rest of the work, in the same window.",
    items: [
      { title: "One next step in Git", body: "The Git pane shows what to do next: commit, push and create the PR, resolve a conflict, fix a failing check." },
      { title: "Rewind and fork", body: "Go back to a message, files included, or branch off after a reply. The original session stays as it is." },
      { title: "Ask about lines", body: "Browse the whole working folder, pick lines, and send the agent one message with every request." },
      { title: "Edit Markdown", body: "Slash commands and movable blocks. If the agent edits the same file, the changes are merged line by line." },
    ],
  },
  install: {
    title: "Install",
    os: "Operating system",
    copy: "Copy command",
    copied: "Copied",
    notes: {
      macos: "Installs Plyfold.app in Applications. Apple silicon and Intel. The app updates itself after that.",
      linux: "Preview. Installs the .deb, or an AppImage where there is no apt.",
      windows: "A per-user install on Windows 10 and 11, from PowerShell.",
    } satisfies Record<OS, string>,
    unsignedBefore: "The builds are not signed yet. The scripts install without a warning; a file from the",
    releases: "releases",
    unsignedAfter: "needs one extra step, described in the release notes.",
  },
  closing: {
    title: "Pick the result with the evidence in front of you.",
    download: "Download for macOS",
    other: "Other platforms",
    next: "Next: comparison templates you can run again.",
    roadmap: "Roadmap",
  },
  supporter: {
    label: "Supported by",
    heroBefore: "Supported by",
    heroAfter: ".",
  },
  footer: {
    license: "MIT License",
    releases: "Releases",
    changelog: "Changelog",
  },
};

export type Messages = typeof en;

const ja: Messages = {
  meta: {
    title: "Plyfold: コーディングエージェントを並べて動かす",
    description:
      "Claude Code、Codex、OpenCode、Antigravity をそれぞれ専用の git worktree で並べて動かせるデスクトップアプリです。テストに通った結果をマージできます。",
  },
  nav: {
    compare: "比較",
    workflows: "ワークフロー",
    artifacts: "Artifact",
    changelog: "変更履歴",
    install: "インストール",
    sections: "セクション",
    more: "詳しく見る",
    language: "言語",
    github: "GitHub の Plyfold",
    openMenu: "メニューを開く",
    closeMenu: "メニューを閉じる",
  },
  menu: {
    features: "機能",
    agents: "エージェント",
    resources: "リソース",
    agentsMore: "ACP Registry からエージェントを追加",
    agentsGuide: "対応エージェントの一覧",
    resourceItems: [
      { icon: "book", title: "README", desc: "概要、インストール、データの保存場所", href: "https://github.com/Tettu0530/plyfold/blob/main/README.ja.md" },
      { icon: "fileText", title: "エージェントとプロファイル", desc: "組み込みのエージェント、キーとログイン", href: "https://github.com/Tettu0530/plyfold/blob/main/docs/agents.md" },
      { icon: "workflow", title: "ワークフロー", desc: "ワークフローの動き方とスクリプト API", href: "https://github.com/Tettu0530/plyfold/blob/main/docs/workflows.md" },
      { icon: "puzzle", title: "プラグインの作り方", desc: "書き方とリファレンス（英語）", href: "https://github.com/Tettu0530/plyfold/blob/main/docs/plugin-guide.md" },
      { icon: "history", title: "変更履歴", desc: "各リリースで入ったもの", href: "https://github.com/Tettu0530/plyfold/blob/main/CHANGELOG.md" },
      { icon: "map", title: "ロードマップ", desc: "次に予定しているもの", href: "https://github.com/Tettu0530/plyfold/blob/main/ROADMAP.md" },
    ],
    latestLabel: "最新リリース",
    latestTitle: "0.28.1",
    latestDesc: "Ultra ワークフロー、対応待ちの受信箱、巻き戻しと分岐、新しい Git のペインが入りました。macOS、Windows、Linux 版をダウンロードできます。",
  },
  hero: {
    badge: "Ultra ワークフローと対応待ちの受信箱",
    title: "エージェントを並べて動かす。テストに通った結果をマージする。",
    lead: "Claude Code、Codex、OpenCode、Antigravity 用のデスクトップアプリです。エージェントはそれぞれ専用の git worktree で作業します。各 worktree でテストを走らせて、選んだ結果を残せます。",
    download: "macOS 版をダウンロード",
    source: "GitHub でソースを見る",
    note: "MIT ライセンス。Linux はプレビュー版です。",
    stagesLabel: "1 つの課題が、指示からプルリクエストになるまで",
    stages: [
      { name: "実行", body: "同じ指示を、エージェントごとの worktree で。", alt: "Claude Code と Codex が同じ指示を受けて、それぞれの計画を並んで進めている" },
      { name: "検証", body: "各 worktree でテストを走らせて、判定を頼む。", alt: "2 つの候補の比較。どちらの worktree でも npm test と型チェックが成功していて、候補 1 が採用と判定されている" },
      { name: "組み合わせ", body: "それぞれの良いところをハンク単位で。", alt: "2 つの候補の組み合わせ。cache.test.ts の 1 ハンクと docs/caching.md を選んだ状態で、どちらも取り込めると表示されている" },
      { name: "仕上げ", body: "マージするか、プルリクエストを作る。", alt: "比較の内容から下書きされたプルリクエストが作成されて、チェックが成功している" },
    ],
  },
  compare: {
    title: "同じ課題を複数のエージェントに。良いところをハンク単位で。",
    body: "2〜4 個のプロファイルを選んで、同じ指示を渡します。どちらの答えにも欲しい部分があれば、ハンク単位で組み合わせられます。選んだ変更は Plyfold が使い捨てのコピーで先に試すので、衝突は候補を作る前にわかります。",
    points: [
      "候補が変わると、テストのやり直しが必要だと表示されます",
      "別のエージェントに判定を頼んだり、候補ごとにレビューさせたりできます",
      "比較の画面から、そのままプルリクエストを作成できます",
    ],
    tryIt: "試せます。cache.ts を選ぶと衝突します。",
  },
  inbox: {
    title: "セッションは多くても、見る場所は 1 つ。",
    body: "許可の確認、質問、許可を待つワークフロー、エラー、失敗したチェックが、全セッションから 1 つの受信箱に届きます。いまの画面を離れずに、その場で答えられます。",
    points: ["⌘⇧I でどこからでも開けます", "同じ種類の確認は、一覧を見てからまとめて許可できます", "macOS では、待っている件数が Dock に出ます"],
  },
  workflows: {
    title: "1 つの会話に収まらない作業を。",
    body: "手順が決まっていれば、エージェントがスクリプトを書いて多数のセッションを並列に動かします。目標しか決まっていなければ Ultra ワークフローを。オーケストレーターが計画を立てて、タスクの開始から結果の確認まで受け持ちます。",
    points: [
      "頼んだエージェントの複製に限らず、どのプロファイルやエージェントでも動かせます",
      "許可するまで、何も始まりません",
      "動ける範囲は各セッションの worktree の中だけで、決めた上限も超えません",
    ],
    kinds: "ワークフローの種類",
  },
  artifacts: {
    title: "スライドもボードも、コードの隣で。",
    before: "エージェントに",
    after: "でスライドやホワイトボードを作らせて、アーティファクトのペインで見たり編集したりできます。アーティファクトは worktree とは別に、セッションごとに保存されます。",
    alt: "スライドのアーティファクトを、それを作ったセッションの隣のペインで開いている",
  },
  plugins: {
    title: "プラグインで広げる。動くのはサンドボックスの中だけ。",
    body: "スラッシュコマンド、API プロバイダー、セッションの節目で動くフック、作業の起点にする issue の一覧を足せます。プラグインは 1 つのファイルで、設定から選ぶか、ウィンドウにドロップして入れます。",
    points: [
      "ネイティブコードは実行しません。スクリプトは QuickJS のサンドボックスで動きます",
      "プラグインの権限は、インストールの前に平易な言葉で表示されます",
      "リポジトリに置いたプラグインは、承認するまで読み込まれません",
    ],
    label: "プラグインで足せるもの",
    items: [
      { title: "スラッシュコマンド", body: "入力欄で使うプロンプトのテンプレート" },
      { title: "プロバイダー", body: "Claude Code、Codex、OpenCode が使う API サービス。モデルの一覧と使用量も表示" },
      { title: "変換", body: "プロバイダーの応答を整える小さな関数" },
      { title: "レポート", body: "テストや lint の出力を、比較の画面で件数と失敗の一覧に" },
      { title: "フック", body: "ターンの終了、マージ、プルリクエスト、許可待ち、ブランチの状態に合わせて動く処理" },
      { title: "外部連携", body: "通信先は宣言したホストだけ。キーは OS の認証情報ストアに保管" },
      { title: "ソース", body: "issue からセッションや比較を始める" },
    ],
  },
  agents: {
    title: "いつもの CLI をそのまま使う。",
    body: "Plyfold は独自のエージェントループを持ちません。CLI を ACP で起動して、その動きを表示します。許可の確認への応答や git まわりの作業も、Plyfold が受け持ちます。",
    adapter: "npx、ACP アダプター",
    registry: "agy、ACP Registry",
    points: [
      "1 つの CLI に、キーの異なる複数のプロファイルを作れます",
      "キーは OS の認証情報ストアに保存されます",
      "ACP Registry からエージェントを追加できます",
    ],
  },
  features: {
    title: "残りの作業も、同じウィンドウで。",
    items: [
      { title: "Git の次の一手", body: "コミット、push と PR の作成、競合の解決、失敗したチェックの修正。次にすることを、Git のペインが 1 つ示します。" },
      { title: "巻き戻しと分岐", body: "ファイルごと過去のメッセージに戻るか、返答の直後から分岐できます。元のセッションはそのまま残ります。" },
      { title: "行を選んで頼む", body: "作業フォルダ全体から気になる行を選んで、1 通の依頼にまとめてエージェントに送れます。" },
      { title: "Markdown の編集", body: "スラッシュコマンドとブロックの並べ替えが使えます。エージェントが同じファイルを変えても、行単位で統合します。" },
    ],
  },
  install: {
    title: "インストール",
    os: "OS",
    copy: "コマンドをコピー",
    copied: "コピーしました",
    notes: {
      macos: "アプリケーションフォルダに Plyfold.app を入れます。Apple シリコンと Intel に対応しています。以降はアプリが自動で更新します。",
      linux: "プレビュー版です。.deb を入れます。apt がない環境では、代わりに AppImage を入れます。",
      windows: "PowerShell から、Windows 10 と 11 にユーザー単位でインストールします。",
    },
    unsignedBefore: "ビルドにはまだ署名がありません。スクリプトで入れれば警告は出ません。",
    releases: "リリース",
    unsignedAfter: "からファイルを直接ダウンロードした場合は、リリースノートにある手順が 1 つ必要です。",
  },
  closing: {
    title: "根拠を目の前にして、結果を選ぶ。",
    download: "macOS 版をダウンロード",
    other: "ほかの OS",
    next: "次の予定: 繰り返し使える比較のテンプレート。",
    roadmap: "ロードマップ",
  },
  supporter: {
    label: "後援",
    heroBefore: "",
    heroAfter: " が後援しています。",
  },
  footer: {
    license: "MIT ライセンス",
    releases: "リリース",
    changelog: "変更履歴",
  },
};

const zhCN: Messages = {
  meta: {
    title: "Plyfold：并排运行编程智能体",
    description:
      "一款桌面应用：在各自的 git worktree 中并排运行 Claude Code、Codex、OpenCode 和 Antigravity，并合并通过测试的结果。",
  },
  nav: {
    compare: "比较",
    workflows: "工作流",
    artifacts: "Artifact",
    changelog: "更新日志",
    install: "安装",
    sections: "章节",
    more: "了解更多",
    language: "语言",
    github: "GitHub 上的 Plyfold",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
  },
  menu: {
    features: "功能",
    agents: "智能体",
    resources: "资源",
    agentsMore: "从 ACP Registry 添加更多智能体",
    agentsGuide: "全部支持的智能体",
    resourceItems: [
      { icon: "book", title: "README", desc: "概览、安装和数据存放位置", href: "https://github.com/Tettu0530/plyfold/blob/main/README.zh-CN.md" },
      { icon: "fileText", title: "智能体和配置文件", desc: "内置智能体、密钥和登录", href: "https://github.com/Tettu0530/plyfold/blob/main/docs/agents.md" },
      { icon: "workflow", title: "工作流", desc: "工作流的运行方式和脚本 API", href: "https://github.com/Tettu0530/plyfold/blob/main/docs/workflows.md" },
      { icon: "puzzle", title: "插件编写指南", desc: "写法与参考（英文）", href: "https://github.com/Tettu0530/plyfold/blob/main/docs/plugin-guide.md" },
      { icon: "history", title: "更新日志", desc: "每个版本带来的内容", href: "https://github.com/Tettu0530/plyfold/blob/main/CHANGELOG.md" },
      { icon: "map", title: "路线图", desc: "接下来的计划", href: "https://github.com/Tettu0530/plyfold/blob/main/ROADMAP.md" },
    ],
    latestLabel: "最新版本",
    latestTitle: "0.28.1",
    latestDesc: "新增 Ultra 工作流、待处理收件箱、回退与分叉，以及新的 Git 窗格。提供 macOS、Windows 和 Linux 版下载。",
  },
  hero: {
    badge: "Ultra 工作流与待处理收件箱",
    title: "并排运行编程智能体，合并通过测试的那个。",
    lead: "一款面向 Claude Code、Codex、OpenCode 和 Antigravity 的桌面应用。每个智能体都在自己的 git worktree 中工作；在每个 worktree 中运行测试，保留你选中的结果。",
    download: "下载 macOS 版",
    source: "在 GitHub 上查看源码",
    note: "MIT 许可。Linux 为预览版。",
    stagesLabel: "一个任务，从指令到拉取请求",
    stages: [
      { name: "运行", body: "相同的指令，每个智能体一个 worktree。", alt: "Claude Code 和 Codex 收到相同的指令，并排按各自的计划工作" },
      { name: "验证", body: "在每个 worktree 中运行测试，再请求判定。", alt: "比较两个候选：两个 worktree 中的 npm test 和类型检查都已通过，判定采用候选 1" },
      { name: "组合", body: "从各候选中挑选最好的 hunk。", alt: "组合两个候选：选中 cache.test.ts 的一个 hunk 和 docs/caching.md，两者都可应用" },
      { name: "交付", body: "合并，或创建拉取请求。", alt: "根据比较内容起草的拉取请求已创建，检查已通过" },
    ],
  },
  compare: {
    title: "同一个任务，多个智能体，取各自最好的 hunk。",
    body: "选择 2 到 4 个配置文件，给它们同一条指令。如果两个答案各有可取之处，可以按 hunk 组合。Plyfold 会先在一次性副本上试用你的选择，因此在创建之前就能看到冲突。",
    points: [
      "候选发生变化时，测试结果会被标记为过期",
      "可以请另一个智能体给出判定，或逐个审查候选",
      "直接从比较界面创建拉取请求",
    ],
    tryIt: "可以试试：选中 cache.ts，看它如何冲突。",
  },
  inbox: {
    title: "会话再多，需要你的地方只有一处。",
    body: "所有会话的权限请求、问题、等待允许的工作流、错误和失败的检查，都会汇入同一个收件箱。不必离开当前界面，当场就能回应。",
    points: ["随时用 ⌘⇧I 打开", "看过列表后，可以一次允许多个同类请求", "在 macOS 上，Dock 角标会显示等待的数量"],
  },
  workflows: {
    title: "一次对话装不下的工作。",
    body: "步骤明确时，智能体会编写脚本，并行运行许多会话。只有目标时，可以用 Ultra 工作流交给编排者，由它制定计划、启动任务并检查结果。",
    points: [
      "可使用任意配置文件和智能体，而不只是发起者的副本",
      "在你允许之前，什么都不会开始",
      "权限仅限于各会话的 worktree，且不超出你设定的限制",
    ],
    kinds: "工作流类型",
  },
  artifacts: {
    title: "幻灯片和白板，就在代码旁边。",
    before: "让智能体通过",
    after: "制作幻灯片或白板，然后在 Artifacts 窗格中浏览和编辑。Artifact 按会话保存，与 worktree 分开。",
    alt: "在 Artifacts 窗格中打开的幻灯片 Artifact，旁边是创建它的会话",
  },
  plugins: {
    title: "用插件扩展 Plyfold，只在沙箱中运行。",
    body: "添加斜杠命令、API 提供商、在会话关键时刻运行的钩子，以及可作为工作起点的 issue 列表。插件是一个文件，可以从设置中安装，也可以拖放到窗口上。",
    points: [
      "不运行原生代码：脚本在 QuickJS 沙箱中运行",
      "安装前以易懂的文字显示权限",
      "仓库中的插件需要你批准后才会加载",
    ],
    label: "插件可以添加的内容",
    items: [
      { title: "斜杠命令", body: "输入框中使用的提示词模板" },
      { title: "提供商", body: "供 Claude Code、Codex 和 OpenCode 使用的 API 服务，并显示模型和用量" },
      { title: "转换", body: "整理提供商响应的小函数" },
      { title: "报告", body: "把测试和 lint 的输出变成“比较”中的数量和失败列表" },
      { title: "钩子", body: "在回合结束、合并、拉取请求、等待授权和分支状态时运行" },
      { title: "外部集成", body: "只连接声明的主机；密钥保存在系统的凭据存储中" },
      { title: "来源", body: "从 issue 开始会话或比较" },
    ],
  },
  agents: {
    title: "直接使用你已有的 CLI。",
    body: "Plyfold 没有自己的智能体循环。它通过 ACP 启动 CLI，展示它的操作，回应权限请求，并处理 git 相关的工作。",
    adapter: "npx，ACP 适配器",
    registry: "agy，ACP Registry",
    points: [
      "一个 CLI 可有多个配置文件，各用各的密钥",
      "密钥保存在系统的凭据存储中",
      "可从 ACP Registry 添加更多智能体",
    ],
  },
  features: {
    title: "其余的工作，也在同一个窗口里。",
    items: [
      { title: "Git 的下一步", body: "提交、推送并创建 PR、解决冲突、修复失败的检查：Git 窗格会告诉你接下来做什么。" },
      { title: "回退与分叉", body: "连同文件回到某条消息，或从某条回复之后分叉。原会话保持不变。" },
      { title: "选中几行来提问", body: "浏览整个工作文件夹，选中若干行，把所有请求合成一条消息发给智能体。" },
      { title: "编辑 Markdown", body: "支持斜杠命令和可移动的块。智能体修改同一文件时，更改会逐行合并。" },
    ],
  },
  install: {
    title: "安装",
    os: "操作系统",
    copy: "复制命令",
    copied: "已复制",
    notes: {
      macos: "将 Plyfold.app 安装到“应用程序”中，支持 Apple 芯片和 Intel。之后应用会自动更新。",
      linux: "预览版。安装 .deb；没有 apt 的系统安装 AppImage。",
      windows: "在 PowerShell 中为当前用户安装，支持 Windows 10 和 11。",
    },
    unsignedBefore: "构建尚未签名。通过脚本安装不会出现警告；从",
    releases: "Releases",
    unsignedAfter: "下载的文件需要多一个步骤，发行说明中有介绍。",
  },
  closing: {
    title: "依据摆在眼前，再选择结果。",
    download: "下载 macOS 版",
    other: "其他平台",
    next: "下一步：可重复使用的比较模板。",
    roadmap: "路线图",
  },
  supporter: {
    label: "支持方",
    heroBefore: "由",
    heroAfter: " 支持。",
  },
  footer: {
    license: "MIT 许可",
    releases: "Releases",
    changelog: "更新日志",
  },
};

const dict: Record<Locale, Messages> = { en, ja: jaSpacing(ja), "zh-CN": zhCN };

export function t(locale: string | undefined | null): Messages {
  return dict[toLocale(locale)];
}

export const links = {
  repo: "https://github.com/Tettu0530/plyfold",
  releases: "https://github.com/Tettu0530/plyfold/releases",
  changelog: "https://github.com/Tettu0530/plyfold/blob/main/CHANGELOG.md",
  roadmap: "https://github.com/Tettu0530/plyfold/blob/main/ROADMAP.md",
  openArtifact: "https://openartifact.net/",
  ungrange: "https://ungrange.com",
};

export const installCommands: Record<OS, { prompt: string; command: string }> = {
  macos: { prompt: "$", command: "curl -fsSL https://raw.githubusercontent.com/Tettu0530/plyfold/main/install.sh | sh" },
  linux: { prompt: "$", command: "curl -fsSL https://raw.githubusercontent.com/Tettu0530/plyfold/main/install.sh | sh" },
  windows: { prompt: "PS>", command: "irm https://raw.githubusercontent.com/Tettu0530/plyfold/main/install.ps1 | iex" },
};
