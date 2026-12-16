// Nowaki routes locales but doesn't translate: the strings live here.
// Facts come from Plyfold's README.md / README.ja.md / README.zh-CN.md, CHANGELOG.md and docs/.
// UI terms in the mocks (Idle, Passed, Merge this run, ...) match the app's own dictionaries
// (apps/desktop/src/i18n/{en,ja,zh}). Keep them in sync.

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

/** The page's path for a locale (the default locale has no prefix). */
export function localeHome(locale: Locale): string {
  return locale === defaultLocale ? "/" : `/${locale}/`;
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
    superweave: "Superweave",
    artifacts: "Artifacts",
    changelog: "Changelog",
    install: "Install",
    sections: "Sections",
    language: "Language",
    github: "Plyfold on GitHub",
  },
  menu: {
    features: "Features",
    agents: "Agents",
    resources: "Resources",
    featureItems: [
      { icon: "scale", title: "Compare candidates", desc: "One prompt, 2 to 4 agents, tests in every worktree", href: "#compare" },
      { icon: "workflow", title: "Superweave and delegation", desc: "Many sessions in parallel, on any profile", href: "#superweave" },
      { icon: "presentation", title: "Open Artifact", desc: "Decks, whiteboards and designs in a pane", href: "#artifacts" },
      { icon: "key", title: "Profiles and keys", desc: "Several keys per CLI, kept in the OS store", href: "#agents" },
      { icon: "panels", title: "Sessions and side chat", desc: "Split panes, status at a glance, read-only forks", href: "#features" },
      { icon: "gitBranch", title: "Git and diffs", desc: "Line comments, commit, merge, pull requests", href: "#features" },
    ],
    agentsMore: "Add more agents from the ACP Registry",
    agentsGuide: "Agents and profiles guide",
    resourceItems: [
      { icon: "book", title: "README", desc: "Overview, install and where data lives", href: "https://github.com/Tettu0530/plyfold#readme" },
      { icon: "fileText", title: "Agents and profiles", desc: "Built-in agents, keys and logins", href: "https://github.com/Tettu0530/plyfold/blob/main/docs/agents.md" },
      { icon: "workflow", title: "Superweave", desc: "How a workflow runs, and its script API", href: "https://github.com/Tettu0530/plyfold/blob/main/docs/workflows.md" },
      { icon: "history", title: "Changelog", desc: "What shipped in each release", href: "https://github.com/Tettu0530/plyfold/blob/main/CHANGELOG.md" },
      { icon: "map", title: "Roadmap", desc: "What comes next", href: "https://github.com/Tettu0530/plyfold/blob/main/ROADMAP.md" },
    ],
    latestLabel: "Latest release",
    latestTitle: "0.20.1",
    latestDesc: "Superweave and delegation. Downloads for macOS, Windows and Linux.",
  },
  hero: {
    badge: "Superweave and delegation are in",
    title: "Run coding agents side by side. Merge the one that passes.",
    lead: "A desktop app for Claude Code, Codex, OpenCode and Antigravity. Each agent works in its own git worktree; you run your tests in each and keep the result you pick.",
    download: "Download for macOS",
    source: "Source on GitHub",
    note: "MIT licensed. Windows and Linux in preview.",
    screenshotAlt:
      "Two sessions side by side working on the same prompt: Claude Code and Codex each follow their own plan and run their tests in separate worktrees",
  },
  compare: {
    title: "Same task. Several agents. Keep the evidence.",
    body: "Pick 2 to 4 profiles. Each gets the same prompt in a worktree of its own. Run your tests in every one, ask another agent for a verdict, then merge the candidate you pick.",
    points: [
      "Results are marked stale when the candidate changes",
      "Combine selected files into a new worktree",
      "Past comparisons stay browsable",
    ],
    mockLabel: "Example: two candidates compared, with their tests passed and a verdict",
    candidate: "Candidate",
    time: "Time",
    tokens: "Tokens",
    cost: "Cost",
    changes: "Changes",
    files: (n: number) => `${n} files`,
    passed: "Passed",
    verdict: "Verdict: take this",
    idle: "Idle",
    diff: "Diff",
    merge: "Merge this run",
  },
  superweave: {
    title: "Work too large for one conversation.",
    body: "With Superweave, an agent writes a short program that starts many sessions in parallel, waits for them and combines what they report. Delegation hands a single task to another profile.",
    points: [
      "Any profile and agent, not copies of the one that asked",
      "Every session is a normal one you can open, stop and merge",
      "Runs only after you allow it, isolated from files and network",
    ],
    mockLabel: "Example: a Superweave run starting test sessions on four profiles",
    task: "Add tests for every module",
    working: "Working",
    done: "Done",
  },
  artifacts: {
    title: "Decks and boards, beside the code.",
    before: "Ask an agent for a slide deck, a whiteboard or a design with",
    after: ", then browse and edit it in the Artifacts pane. Artifacts are kept per session, apart from the worktree.",
    alt: "A slide deck artifact open in the Artifacts pane next to the session that made it",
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
  features: [
    { title: "Sessions and panes", body: "Split panes any way, see every session's status, reopen with context." },
    { title: "Side chat", body: "Ask about a session in a read-only fork while it keeps working." },
    { title: "Git and diffs", body: "Comment on diff lines, then commit, push, merge or open a pull request." },
    { title: "Built-in tools", body: "A browser pane, terminals in the session's folder, a file viewer." },
  ],
  install: {
    title: "Install",
    os: "Operating system",
    copy: "Copy command",
    copied: "Copied",
    notes: {
      macos: "Installs Plyfold.app in Applications. Apple silicon and Intel. The app updates itself after that.",
      linux: "Preview. Installs the .deb, or an AppImage where there is no apt.",
      windows: "Preview. A per-user install on Windows 10 and 11, from PowerShell.",
    } satisfies Record<OS, string>,
    unsignedBefore: "The builds are not signed yet. The scripts install without a warning; a file from the",
    releases: "releases",
    unsignedAfter: "needs one extra step, described in the release notes.",
  },
  closing: {
    title: "Pick the result with the evidence in front of you.",
    download: "Download for macOS",
    other: "Other platforms",
    next: "Next: plugins for slash commands and API providers.",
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
      "Claude Code、Codex、OpenCode、Antigravity をそれぞれ専用の git worktree で並べて動かし、テストに通った結果をマージするデスクトップアプリです。",
  },
  nav: {
    compare: "比較",
    superweave: "Superweave",
    artifacts: "Artifact",
    changelog: "変更履歴",
    install: "インストール",
    sections: "セクション",
    language: "言語",
    github: "GitHub の Plyfold",
  },
  menu: {
    features: "機能",
    agents: "エージェント",
    resources: "リソース",
    featureItems: [
      { icon: "scale", title: "候補を比べる", desc: "1 つの指示を 2〜4 個のエージェントに。各 worktree でテスト", href: "#compare" },
      { icon: "workflow", title: "Superweave と委任", desc: "どのプロファイルでも、多数のセッションを並列に", href: "#superweave" },
      { icon: "presentation", title: "Open Artifact", desc: "スライド、ホワイトボード、デザインをペインで", href: "#artifacts" },
      { icon: "key", title: "プロファイルとキー", desc: "1 つの CLI に複数のキー。OS のストアに保存", href: "#agents" },
      { icon: "panels", title: "セッションとサイドチャット", desc: "ペイン分割、状態の一覧、読み取り専用のフォーク", href: "#features" },
      { icon: "gitBranch", title: "Git と差分", desc: "行コメント、コミット、マージ、プルリクエスト", href: "#features" },
    ],
    agentsMore: "ACP Registry からエージェントを追加",
    agentsGuide: "エージェントとプロファイルのガイド",
    resourceItems: [
      { icon: "book", title: "README", desc: "概要、インストール、データの保存場所", href: "https://github.com/Tettu0530/plyfold/blob/main/README.ja.md" },
      { icon: "fileText", title: "エージェントとプロファイル", desc: "組み込みのエージェント、キーとログイン", href: "https://github.com/Tettu0530/plyfold/blob/main/docs/agents.md" },
      { icon: "workflow", title: "Superweave", desc: "ワークフローの動き方とスクリプト API", href: "https://github.com/Tettu0530/plyfold/blob/main/docs/workflows.md" },
      { icon: "history", title: "変更履歴", desc: "各リリースで入ったもの", href: "https://github.com/Tettu0530/plyfold/blob/main/CHANGELOG.md" },
      { icon: "map", title: "ロードマップ", desc: "次に予定しているもの", href: "https://github.com/Tettu0530/plyfold/blob/main/ROADMAP.md" },
    ],
    latestLabel: "最新リリース",
    latestTitle: "0.20.1",
    latestDesc: "Superweave と委任。macOS、Windows、Linux 版をダウンロードできます。",
  },
  hero: {
    badge: "Superweave と委任に対応しました",
    title: "エージェントを並べて動かし、通った結果をマージする。",
    lead: "Claude Code、Codex、OpenCode、Antigravity のためのデスクトップアプリです。エージェントはそれぞれ専用の git worktree で作業します。それぞれでテストを走らせ、選んだ結果を残せます。",
    download: "macOS 版をダウンロード",
    source: "GitHub でソースを見る",
    note: "MIT ライセンス。Windows と Linux はプレビュー版です。",
    screenshotAlt:
      "同じ指示を受けた 2 つのセッションを並べた画面。Claude Code と Codex がそれぞれの計画に沿って、別々の worktree でテストを実行している",
  },
  compare: {
    title: "同じ課題を複数のエージェントに。根拠を残して選ぶ。",
    body: "2〜4 個のプロファイルを選ぶと、それぞれが専用の worktree で同じ指示を受けます。すべての worktree でテストを走らせ、別のエージェントに判定を頼み、選んだ候補をマージできます。",
    points: [
      "候補が変わると、テストの結果は古いものとして示されます",
      "選んだファイルを組み合わせて新しい worktree を作れます",
      "過去の比較はあとから見返せます",
    ],
    mockLabel: "例: 2 つの候補を比べた画面。どちらもテストに成功し、判定が出ている",
    candidate: "候補",
    time: "時間",
    tokens: "トークン",
    cost: "費用",
    changes: "変更",
    files: (n: number) => `${n} ファイル`,
    passed: "成功",
    verdict: "判定: 採用",
    idle: "待機",
    diff: "差分",
    merge: "これをマージ",
  },
  superweave: {
    title: "1 つの会話に収まらない作業を。",
    body: "Superweave では、エージェントが短いプログラムを書き、多数のセッションを並列に起動して、その結果をまとめます。委任を使えば、1 つの作業を別のプロファイルに任せられます。",
    points: [
      "依頼したエージェントの複製ではなく、どのプロファイルやエージェントでも動かせます",
      "起動されるのは普通のセッションで、開く、止める、マージするができます",
      "許可するまで動かず、ファイルやネットワークから隔離されて動きます",
    ],
    mockLabel: "例: Superweave が 4 つのプロファイルでテスト作成のセッションを動かしている",
    task: "各モジュールにテストを追加",
    working: "実行中",
    done: "完了",
  },
  artifacts: {
    title: "スライドもボードも、コードの隣で。",
    before: "エージェントに",
    after: "でスライドやホワイトボード、デザインを作らせ、Artifacts ペインで閲覧、編集できます。Artifact はセッションごとに worktree とは別に保存されます。",
    alt: "スライドの Artifact を、それを作ったセッションの隣の Artifacts ペインで開いている",
  },
  agents: {
    title: "いつもの CLI をそのまま使う。",
    body: "Plyfold は独自のエージェントのループを持ちません。CLI を ACP で起動し、その動きを表示し、権限の確認に答え、git まわりを受け持ちます。",
    adapter: "npx、ACP アダプター",
    registry: "agy、ACP Registry",
    points: [
      "1 つの CLI に、キーの異なる複数のプロファイルを作れます",
      "キーは OS の認証情報ストアに保存されます",
      "ACP Registry からエージェントを追加できます",
    ],
  },
  features: [
    { title: "セッションとペイン", body: "ペインを自由に分割し、各セッションの状態を確認し、文脈ごと再開できます。" },
    { title: "サイドチャット", body: "セッションの作業を止めずに、読み取り専用のフォークで質問できます。" },
    { title: "Git と差分", body: "差分の行にコメントし、コミット、プッシュ、マージ、プルリクエストまで行えます。" },
    { title: "内蔵ツール", body: "ブラウザペイン、セッションのフォルダで開くターミナル、ファイルビューアー。" },
  ],
  install: {
    title: "インストール",
    os: "OS",
    copy: "コマンドをコピー",
    copied: "コピーしました",
    notes: {
      macos: "アプリケーションフォルダに Plyfold.app を入れます。Apple シリコンと Intel に対応しています。以降はアプリが自動で更新します。",
      linux: "プレビュー版です。.deb を入れます。apt がない環境では AppImage を入れます。",
      windows: "プレビュー版です。PowerShell から、Windows 10 と 11 にユーザー単位でインストールします。",
    },
    unsignedBefore: "ビルドにはまだ署名がありません。スクリプトで入れれば警告は出ません。",
    releases: "リリース",
    unsignedAfter: "からファイルを直接ダウンロードした場合は、リリースノートにある手順が 1 つ必要です。",
  },
  closing: {
    title: "根拠を目の前にして、結果を選ぶ。",
    download: "macOS 版をダウンロード",
    other: "ほかの OS",
    next: "次の予定: スラッシュコマンドと API プロバイダーのプラグイン。",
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
    superweave: "Superweave",
    artifacts: "Artifact",
    changelog: "更新日志",
    install: "安装",
    sections: "章节",
    language: "语言",
    github: "GitHub 上的 Plyfold",
  },
  menu: {
    features: "功能",
    agents: "智能体",
    resources: "资源",
    featureItems: [
      { icon: "scale", title: "比较候选", desc: "一条指令交给 2 到 4 个智能体，在每个 worktree 中测试", href: "#compare" },
      { icon: "workflow", title: "Superweave 和委派", desc: "使用任意配置文件，并行运行多个会话", href: "#superweave" },
      { icon: "presentation", title: "Open Artifact", desc: "在窗格中查看幻灯片、白板和设计", href: "#artifacts" },
      { icon: "key", title: "配置文件和密钥", desc: "一个 CLI 多个密钥，保存在系统存储中", href: "#agents" },
      { icon: "panels", title: "会话和侧边对话", desc: "拆分窗格、一览状态、只读分支", href: "#features" },
      { icon: "gitBranch", title: "Git 和差异", desc: "行评论、提交、合并、拉取请求", href: "#features" },
    ],
    agentsMore: "从 ACP Registry 添加更多智能体",
    agentsGuide: "智能体和配置文件指南",
    resourceItems: [
      { icon: "book", title: "README", desc: "概览、安装和数据存放位置", href: "https://github.com/Tettu0530/plyfold/blob/main/README.zh-CN.md" },
      { icon: "fileText", title: "智能体和配置文件", desc: "内置智能体、密钥和登录", href: "https://github.com/Tettu0530/plyfold/blob/main/docs/agents.md" },
      { icon: "workflow", title: "Superweave", desc: "工作流的运行方式和脚本 API", href: "https://github.com/Tettu0530/plyfold/blob/main/docs/workflows.md" },
      { icon: "history", title: "更新日志", desc: "每个版本带来的内容", href: "https://github.com/Tettu0530/plyfold/blob/main/CHANGELOG.md" },
      { icon: "map", title: "路线图", desc: "接下来的计划", href: "https://github.com/Tettu0530/plyfold/blob/main/ROADMAP.md" },
    ],
    latestLabel: "最新版本",
    latestTitle: "0.20.1",
    latestDesc: "Superweave 和委派。提供 macOS、Windows 和 Linux 版下载。",
  },
  hero: {
    badge: "Superweave 和委派已上线",
    title: "并排运行编程智能体，合并通过测试的那个。",
    lead: "一款面向 Claude Code、Codex、OpenCode 和 Antigravity 的桌面应用。每个智能体都在自己的 git worktree 中工作；在每个 worktree 中运行测试，保留你选中的结果。",
    download: "下载 macOS 版",
    source: "在 GitHub 上查看源码",
    note: "MIT 许可。Windows 和 Linux 为预览版。",
    screenshotAlt:
      "并排显示两个接收相同指令的会话：Claude Code 和 Codex 各自按照自己的计划，在不同的 worktree 中运行测试",
  },
  compare: {
    title: "同一个任务，多个智能体，保留依据。",
    body: "选择 2 到 4 个配置文件，每个都在自己的 worktree 中收到相同的指令。在每个 worktree 中运行测试，请另一个智能体给出判定，然后合并你选中的候选。",
    points: [
      "候选发生变化时，测试结果会被标记为过期",
      "把选中的文件组合到一个新的 worktree 中",
      "过去的比较可以随时回看",
    ],
    mockLabel: "示例：比较两个候选，测试均已通过，并给出了判定",
    candidate: "候选",
    time: "时间",
    tokens: "Token",
    cost: "费用",
    changes: "更改",
    files: (n: number) => `${n} 个文件`,
    passed: "通过",
    verdict: "判定：采用",
    idle: "空闲",
    diff: "差异",
    merge: "合并此项",
  },
  superweave: {
    title: "一次对话装不下的工作。",
    body: "借助 Superweave，智能体会编写一段简短的程序，并行启动多个会话，等待它们完成并汇总结果。委派则可以把单个任务交给另一个配置文件。",
    points: [
      "可使用任意配置文件和智能体，而不只是发起者的副本",
      "启动的都是普通会话，可以打开、停止和合并",
      "经你允许后才会运行，并与文件和网络隔离",
    ],
    mockLabel: "示例：Superweave 在 4 个配置文件上运行编写测试的会话",
    task: "为每个模块添加测试",
    working: "运行中",
    done: "已完成",
  },
  artifacts: {
    title: "幻灯片和白板，就在代码旁边。",
    before: "让智能体通过",
    after: "制作幻灯片、白板或设计，然后在 Artifacts 窗格中浏览和编辑。Artifact 按会话保存，与 worktree 分开。",
    alt: "在 Artifacts 窗格中打开的幻灯片 Artifact，旁边是创建它的会话",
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
  features: [
    { title: "会话和窗格", body: "随意拆分窗格，查看每个会话的状态，连同上下文重新打开。" },
    { title: "侧边对话", body: "在只读分支中询问会话的情况，会话本身继续工作。" },
    { title: "Git 和差异", body: "在差异行上评论，然后提交、推送、合并或创建拉取请求。" },
    { title: "内置工具", body: "浏览器窗格、在会话目录中打开的终端、文件查看器。" },
  ],
  install: {
    title: "安装",
    os: "操作系统",
    copy: "复制命令",
    copied: "已复制",
    notes: {
      macos: "将 Plyfold.app 安装到“应用程序”中，支持 Apple 芯片和 Intel。之后应用会自动更新。",
      linux: "预览版。安装 .deb；没有 apt 的系统安装 AppImage。",
      windows: "预览版。在 PowerShell 中为当前用户安装，支持 Windows 10 和 11。",
    },
    unsignedBefore: "构建尚未签名。通过脚本安装不会出现警告；从",
    releases: "Releases",
    unsignedAfter: "下载的文件需要多一个步骤，发行说明中有介绍。",
  },
  closing: {
    title: "依据摆在眼前，再选择结果。",
    download: "下载 macOS 版",
    other: "其他平台",
    next: "下一步：用于斜杠命令和 API 提供商的插件。",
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

const dict: Record<Locale, Messages> = { en, ja, "zh-CN": zhCN };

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
