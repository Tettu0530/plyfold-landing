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
    latestTitle: "0.34.0",
    latestDesc: "Hand failed checks and review comments to the agent, hear when a pull request's checks end, and run Plyfold on a Linux machine without a screen. Downloads for macOS, Windows and Linux.",
  },
  hero: {
    badge: "Now on your phone, too",
    title: "Don't pick an agent. Race them.",
    lead: "A desktop app that puts coding agents on the same task at once. Test every result, then merge the one you like.",
    download: "Download for macOS",
    source: "Source on GitHub",
    note: "MIT licensed. Linux in preview.",
  },
  compare: {
    title: "Keep the best of both.",
    body: "Take only the changes you want. Conflicts show before anything is created.",
    tryIt: "Try it: pick cache.ts and see it conflict.",
  },
  ask: {
    title: "Stuck? @ another agent.",
    body: "Name one with @. It works in a session of its own, and the answer comes back to yours.",
  },
  themes: {
    title: "Dress it for the day.",
    body: "Eleven themes. Go on, press one.",
  },
  inbox: {
    title: "Many sessions. One place that needs you.",
    body: "Permission requests, questions, workflows to allow, errors and failed checks from every session arrive in one inbox. Answer there and stay where you are.",
  },
  remote: {
    title: "Step away. Your sessions come along.",
    body: "An agent asks, your phone answers. Plyfold Remote opens in the phone's browser and reaches your own computer, over your own Tailscale network.",
    note: "In beta, and off until you turn it on. Needs Tailscale on both, and the computer awake.",
    tryIt: "Go on, press Allow on the phone.",
    going: "The agent on the computer goes on with its tests.",
    done: "Tests passed. The answer is on the phone, too.",
    refused: "That would end the turn here. Try Allow this time.",
    scene: "Answer an agent from the phone",
  },
  workflows: {
    title: "Work too large for one conversation.",
    kindsText: [
      "When you know the steps. An agent writes a script that runs many sessions in parallel.",
      "When you only know the goal. An orchestrator plans the work, starts the tasks and checks the results.",
    ],
    kinds: "Kind of workflow",
  },
  artifacts: {
    title: "Decks and boards, beside the code.",
    before: "Ask an agent for a slide deck or a whiteboard with",
    after: ", then browse and edit it next to the conversation. Artifacts are kept per session, apart from the worktree.",
    alt: "A slide deck artifact open next to the session that made it",
  },
  plugins: {
    title: "Drop in a plugin. Get a feature.",
    body: "Add slash commands, API providers, hooks for a session's moments, and lists of issues to start from. A plugin is one file you drop on the window, and its scripts run only in a sandbox.",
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
    title: "Whatever you run, bring it.",
    body: "The CLIs you already use run as they are. One that isn't here? If it speaks ACP, add it yourself.",
    adapter: "npx, ACP adapter",
    registry: "agy, ACP Registry",
  },
  features: {
    title: "The rest of the work, in the same window.",
    items: [
      { title: "One next step in Git", body: "The Git pane shows what to do next: commit, push and create the PR, resolve a conflict, fix a failing check." },
      { title: "Rewind and fork", body: "Go back to a message, files included, or branch off after a reply. The original session stays as it is." },
      { title: "Ask about lines", body: "Browse the whole working folder, pick lines, and send the agent one message with every request." },
      { title: "Edit Markdown", body: "Slash commands and movable blocks. If the agent edits the same file, the changes are merged line by line." },
      { title: "Start from an issue", body: "Pick a repository, issue, pull request or branch on GitHub, or paste its link. Plyfold clones the repository if it has to." },
      { title: "Reply to one line", body: "Select part of a message and reply to it. The agent gets the quote along with what you write." },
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
    title: "Your turn. Race them.",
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
    latestTitle: "0.34.0",
    latestDesc: "失敗したチェックやレビューのコメントを、選んでエージェントに渡せます。PR のチェックが終わると通知が届きます。画面のない Linux マシンでも動きます。macOS、Windows、Linux 版をダウンロードできます。",
  },
  hero: {
    badge: "スマホからも、使えます",
    title: "エージェントは、競わせるほど強い。",
    lead: "同じ課題を、複数のコーディングエージェントに同時に解かせるデスクトップアプリです。テストに通った候補から、良いものを選んでマージできます。",
    download: "macOS 版をダウンロード",
    source: "GitHub でソースを見る",
    note: "MIT ライセンス。Linux はプレビュー版です。",
  },
  compare: {
    title: "いいとこ取り、できます。",
    body: "欲しい変更だけを選んで、新しい候補に。衝突は、作る前にわかります。",
    tryIt: "cache.ts を選んでみてください。変更が衝突します。",
  },
  ask: {
    title: "迷ったら、@ で聞こう。",
    body: "@ で呼んだエージェントは、別のセッションで動きます。答えは、いまの会話に戻ってきます。",
  },
  themes: {
    title: "気分で、着替えよう。",
    body: "テーマは 11 種類。どれか押してみよう。",
  },
  inbox: {
    title: "どれだけ動かしても、見るのは 1 か所。",
    body: "許可の確認、質問、エラー、失敗したチェックなど、全セッションの用件が「対応待ち」に集まります。いまの画面のまま対応できます。",
  },
  remote: {
    title: "席を立っても、スマホで続きを。",
    body: "エージェントからの確認に、スマホのブラウザで答えられます。つながるのは、自分の Tailscale ネットワークにあるパソコンだけです。",
    note: "ベータ版で、最初はオフになっています。パソコンとスマホの両方に Tailscale が必要です。使うあいだは、パソコンを起動したままにしておきます。",
    tryIt: "スマホの「許可」を押してみよう",
    going: "パソコンのエージェントが、テストを始めました",
    done: "テストに通りました。返答はスマホにも届いています",
    refused: "断ると、ターンはここで終わります。今回は「許可」を押してみよう",
    scene: "スマホからエージェントに答える",
  },
  workflows: {
    title: "大仕事は、手分けで。",
    kindsText: [
      "手順が決まっているなら、こちら。エージェントがスクリプトを書いて、多数のセッションを並列に動かします。",
      "目標だけ決まっているなら、こちら。計画、タスクの開始、結果の確認まで、オーケストレーターが受け持ちます。",
    ],
    kinds: "ワークフローの種類",
  },
  artifacts: {
    title: "スライドもボードも、会話の隣で。",
    before: "エージェントが",
    after: "で、スライドやホワイトボードを作ります。できたものは、会話の隣で見たり編集したりできます。worktree とは別の場所に、セッションごとに保存されます。",
    alt: "スライドのアーティファクトを、それを作ったセッションの隣のペインで開いている",
  },
  plugins: {
    title: "ドロップひとつで、機能を足そう。",
    body: "スラッシュコマンド、API プロバイダー、セッションの節目で動くフック、作業の起点にする issue の一覧を足せます。ファイルを 1 つ、ウィンドウにドロップするだけ。スクリプトが動くのは、サンドボックスの中だけです。",
    label: "プラグインで足せるもの",
    items: [
      { title: "スラッシュコマンド", body: "入力欄で使うプロンプトのテンプレート" },
      { title: "プロバイダー", body: "Claude Code、Codex、OpenCode が使う API サービス。モデルの一覧と使用量も表示" },
      { title: "変換", body: "プロバイダーの応答を整える小さな関数" },
      { title: "レポート", body: "テストや lint の出力を、比較の画面で件数と失敗の一覧に" },
      { title: "フック", body: "ターンの終了、マージ、プルリクエスト、許可待ち、ブランチの状態に合わせて動く処理" },
      { title: "外部連携", body: "通信先は宣言したホストだけ。キーは OS の資格情報ストアに保管" },
      { title: "ソース", body: "issue からセッションや比較を始める" },
    ],
  },
  agents: {
    title: "なんでも、連れてきて。",
    body: "いつもの CLI が、そのまま動きます。ここにないエージェントも、ACP に対応していれば自分で足せます。",
    adapter: "npx、ACP アダプター",
    registry: "agy、ACP Registry",
  },
  features: {
    title: "あれもこれも、同じウィンドウで。",
    items: [
      { title: "Git の次の一手", body: "コミット、push と PR の作成、競合の解決、失敗したチェックの修正。次にやることを、Git のペインが 1 つだけ教えます。" },
      { title: "巻き戻しと分岐", body: "過去のメッセージまで、ファイルも一緒に戻せます。返答の直後から分岐もできます。どちらも、元のセッションはそのまま残ります。" },
      { title: "行を選んで頼む", body: "気になる行を、作業フォルダー全体から選べます。まとめて 1 通の依頼にして、エージェントへ。" },
      { title: "Markdown の編集", body: "スラッシュコマンドも、ブロックの並べ替えも使えます。エージェントが同じファイルを変えても、行単位で統合されます。" },
      { title: "Issue から始める", body: "GitHub のリポジトリ、Issue、PR、ブランチを選ぶか、リンクを貼るだけ。必要なクローンも Plyfold がします。" },
      { title: "気になる一文に返信", body: "メッセージの一部を選んで返信できます。選んだ文は引用として、返信と一緒にエージェントへ届きます。" },
    ],
  },
  install: {
    title: "インストール",
    os: "OS",
    copy: "コマンドをコピー",
    copied: "コピーしました",
    notes: {
      macos: "アプリケーションフォルダーに Plyfold.app を入れます。Apple シリコンと Intel に対応しています。以降はアプリが自動で更新します。",
      linux: "プレビュー版です。.deb を入れます（apt がない環境では AppImage）。",
      windows: "PowerShell から、Windows 10 と 11 にユーザー単位でインストールします。",
    },
    unsignedBefore: "ビルドにはまだ署名がありません。スクリプトで入れれば警告は出ません。",
    releases: "リリース",
    unsignedAfter: "からファイルを直接ダウンロードした場合は、リリースノートにある手順が 1 つ必要です。",
  },
  closing: {
    title: "さあ、競わせてみよう。",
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
    latestTitle: "0.34.0",
    latestDesc: "选择失败的检查和审查评论交给智能体，在 PR 的检查结束时收到通知，还能在没有屏幕的 Linux 机器上运行。提供 macOS、Windows 和 Linux 版下载。",
  },
  hero: {
    badge: "现在，手机上也能用",
    title: "别挑智能体，让它们比一场。",
    lead: "让编程智能体同时完成同一个任务的桌面应用。测试每个结果，再合并你选中的那个。",
    download: "下载 macOS 版",
    source: "在 GitHub 上查看源码",
    note: "MIT 许可。Linux 为预览版。",
  },
  compare: {
    title: "两边的优点，都要。",
    body: "只取想要的更改，合成新的候选。创建之前就能看到冲突。",
    tryIt: "可以试试：选中 cache.ts，看它如何冲突。",
  },
  ask: {
    title: "拿不准？@ 一个来问。",
    body: "用 @ 叫来另一个智能体。它在自己的会话里工作，答案会回到你的对话。",
  },
  themes: {
    title: "看心情，换一身。",
    body: "11 种主题，点一个试试。",
  },
  inbox: {
    title: "会话再多，需要你的地方只有一处。",
    body: "所有会话的权限请求、问题、等待允许的工作流、错误和失败的检查，都会汇入同一个收件箱。不必离开当前界面，当场就能回应。",
  },
  remote: {
    title: "离开座位，用手机接着来。",
    body: "智能体来问，手机就能答。Plyfold Remote 在手机浏览器中打开，只通过你自己的 Tailscale 网络连接到你自己的电脑。",
    note: "测试版，默认关闭。电脑和手机都需要 Tailscale，电脑需要保持唤醒。",
    tryIt: "按一下手机上的“允许”试试",
    going: "电脑上的智能体开始运行测试了",
    done: "测试通过，回答也到了手机上",
    refused: "拒绝的话，这一轮就到此结束。这次按“允许”试试",
    scene: "用手机回答智能体",
  },
  workflows: {
    title: "一次对话装不下的工作。",
    kindsText: [
      "步骤明确时用它。智能体会编写脚本，并行运行许多会话。",
      "只有目标时用它。编排者会制定计划、启动任务并检查结果。",
    ],
    kinds: "工作流类型",
  },
  artifacts: {
    title: "幻灯片和白板，就在代码旁边。",
    before: "让智能体通过",
    after: "制作幻灯片或白板，然后在对话旁边浏览和编辑。Artifact 按会话保存，与 worktree 分开。",
    alt: "打开的幻灯片 Artifact，旁边是创建它的会话",
  },
  plugins: {
    title: "拖进来，就多一个功能。",
    body: "添加斜杠命令、API 提供商、在会话关键时刻运行的钩子，以及可作为工作起点的 issue 列表。插件是一个文件，拖放到窗口上即可安装，脚本只在沙箱中运行。",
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
    title: "用什么，都带来吧。",
    body: "你常用的 CLI 照样运行。这里没有的智能体，只要支持 ACP，就能自己添加。",
    adapter: "npx，ACP 适配器",
    registry: "agy，ACP Registry",
  },
  features: {
    title: "其余的工作，也在同一个窗口里。",
    items: [
      { title: "Git 的下一步", body: "提交、推送并创建 PR、解决冲突、修复失败的检查：Git 窗格会告诉你接下来做什么。" },
      { title: "回退与分叉", body: "连同文件回到某条消息，或从某条回复之后分叉。原会话保持不变。" },
      { title: "选中几行来提问", body: "浏览整个工作文件夹，选中若干行，把所有请求合成一条消息发给智能体。" },
      { title: "编辑 Markdown", body: "支持斜杠命令和可移动的块。智能体修改同一文件时，更改会逐行合并。" },
      { title: "从 issue 开始", body: "选择 GitHub 上的仓库、issue、PR 或分支，或者粘贴链接。本机没有的仓库会由 Plyfold 克隆。" },
      { title: "只回复这一句", body: "选中消息的一部分来回复。智能体会同时收到引用和你写的内容。" },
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
    title: "来，让它们比一场吧。",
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
