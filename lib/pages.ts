// Copy for the feature pages (/features/<slug>) and the agents page (/agents), in every locale.
// Facts come from Plyfold's README Features section, docs/workflows.md, docs/agents.md and CHANGELOG.md.
// Leave out: version numbers of the ACP adapters, numeric limits outside docs/workflows.md, how a
// delegated or Superweave session's permission mode is chosen (still being designed), and plugin
// numbers other than those in the Reference of docs/plugin-guide.md. Text in `backticks` renders as
// inline code.

import type { Locale } from "./i18n.ts";

export const featureSlugs = [
  "compare",
  "superweave",
  "sessions",
  "git-and-diffs",
  "profiles-and-keys",
  "built-in-tools",
  "open-artifact",
  "plugins",
] as const;
export type FeatureSlug = (typeof featureSlugs)[number];

export type Point = { title: string; body: string };
export type Source = { label: string; href: string };

export interface FeaturePage {
  icon: string;
  /** Name in the menu and the page's eyebrow. */
  name: string;
  /** One line under the name in the menu. */
  short: string;
  title: string;
  lead: string;
  points: Point[];
  sources: Source[];
  shotAlt?: string;
}

const repo = "https://github.com/Tettu0530/plyfold";
const blob = `${repo}/blob/main`;
const readme: Record<Locale, string> = {
  en: `${repo}#`,
  ja: `${blob}/README.ja.md#`,
  "zh-CN": `${blob}/README.zh-CN.md#`,
};
const docs = {
  agents: `${blob}/docs/agents.md`,
  workflows: `${blob}/docs/workflows.md`,
  changelog: `${blob}/CHANGELOG.md`,
  pluginGuide: `${blob}/docs/plugin-guide.md`,
  plugins: `${blob}/docs/plugins.md`,
  pluginExamples: `${repo}/tree/main/examples/plugins`,
  officialPlugins: "https://github.com/Tettu0530/plyfold-plugins",
};

const en: Record<FeatureSlug, FeaturePage> = {
  compare: {
    icon: "scale",
    name: "Compare candidates",
    short: "One prompt, 2 to 4 agents, tests in every worktree",
    title: "Give one task to several agents. Keep the evidence for the pick.",
    lead: "Turn on Compare on the new session screen and pick 2 to 4 profiles. Each gets the same prompt in a worktree of its own, and they open side by side. You check every candidate the same way, then merge the one you pick.",
    points: [
      { title: "Same prompt, separate worktrees", body: "Each candidate works on a branch of its own, with the repository's setup and a port of its own, so their changes never mix." },
      { title: "Numbers side by side", body: "See each candidate's time, tokens, cost and changes, and a summary of what the candidates share and where they differ." },
      { title: "Your checks in every worktree", body: "Run verification commands (tests, a type check, a build) in each worktree. Results are kept with the candidate's revision and marked stale when it changes." },
      { title: "A second opinion", body: "Ask another agent for a verdict: it reads every candidate's diff, time, tokens and cost and names one. Or review each candidate and send the findings back as a revision request." },
      { title: "Combine the best parts", body: "Combine selected files from several candidates in a new worktree. The original candidates stay available." },
      { title: "Merge, and keep the record", body: "Merge the candidate you pick. Past comparisons stay browsable by repository, profile and outcome, with the reason for the pick if you wrote one." },
    ],
    sources: [{ label: "README: Compare candidates", href: `${readme.en}compare-candidates` }],
    shotAlt: "Comparing two candidates: a summary of what they share and where they differ, a verdict, verification commands with their results, and each candidate's time, tokens, cost and changes, next to a diff",
  },
  superweave: {
    icon: "workflow",
    name: "Superweave and delegation",
    short: "Hand work to other profiles, one task or many",
    title: "Hand work to other agents, one task or dozens.",
    lead: "An agent can hand one task to another profile with `delegate`, or write a short JavaScript program that Superweave runs to start many sessions in parallel and combine what they report. Every session they start is an ordinary Plyfold session.",
    points: [
      { title: "Delegate one task", body: "With the `delegate` and `list_profiles` tools, an agent hands a task to another profile, even another agent (Claude Code to Codex, for example). It runs in its own worktree and shows under the session that asked, like a subagent." },
      { title: "Superweave for large work", body: "For work too large for one conversation, the agent writes a script. Plyfold runs it in an isolated runtime with no file system, network or process access; its only way out is the `plyfold` API." },
      { title: "Any profile, any agent", body: "The sessions a script starts can use any profile and agent, not only copies of the agent that wrote it. Each runs with its own profile's settings." },
      { title: "Nothing runs until you allow it", body: "Plyfold shows the script above the composer, with its inputs, before it runs. Allow and Deny are Plyfold's own, so an agent's auto-approval cannot start it." },
      { title: "Watch and stop it", body: "The Superweave tab of the side panel shows the phases, each session's state, profile, model and time, the log and the result. Stop ends the script and every session it started." },
      { title: "Sessions you can take over", body: "Open any session a workflow started, read it, stop it, review its diff and merge it with the tools you already use. Branching, loops and fan-out run in the script, not in the parent agent's context." },
    ],
    sources: [
      { label: "docs/workflows.md: Superweave", href: docs.workflows },
      { label: "Changelog: 0.19.0 and 0.20.0", href: docs.changelog },
    ],
  },
  sessions: {
    icon: "panels",
    name: "Sessions and composer",
    short: "Split panes, side chat, a task queue",
    title: "Many sessions at once, each one in view.",
    lead: "Sessions are grouped by repository with their status, and open in panes you split any way. The composer gives you the agent's models, modes and slash commands.",
    points: [
      { title: "Status at a glance", body: "The sidebar groups sessions by repository and shows each one's status: Working, Waiting for permission, Stalled, Idle, Stopped or Error." },
      { title: "Split any pane", body: "Split right with ⌘\\ or down with ⌘⇧\\, drag sessions and panes to rearrange them, and resize by dragging the boundaries." },
      { title: "The whole turn", body: "The transcript shows messages, thoughts, tool calls, inline diffs, the agent's plan and running subagents." },
      { title: "Side chat", body: "⌘J asks about a session in a read-only fork beside it, while the session keeps working." },
      { title: "Hand over and review", body: "Hand a session over to another profile, or have another agent review each turn's diff." },
      { title: "Queue, rest and reopen", body: "A task queue runs a set number of sessions at a time. Idle sessions can rest to free memory, and reopen with their conversation when the agent supports `session/load`." },
      { title: "The composer", body: "Switch model, effort and mode (⇧⇥ cycles modes), with context usage, tokens, tok/s and cost where the agent reports them." },
      { title: "Files, commands, attachments", body: "`@` mentions a file, `/` lists the agent's slash commands. Attach images and files with ⌘U, by pasting or by dropping them. Messages typed during a turn wait and go when it ends." },
    ],
    sources: [
      { label: "README: Sessions and panes", href: `${readme.en}sessions-and-panes` },
      { label: "README: Composer", href: `${readme.en}composer` },
    ],
    shotAlt: "A session running tests with a side chat open beside it, answering a question about the main conversation",
  },
  "git-and-diffs": {
    icon: "gitBranch",
    name: "Git and diffs",
    short: "Line comments, commit, merge, pull requests",
    title: "Review the change where the agent made it.",
    lead: "Every coding session works in a git worktree of its own, and its diff is built from git. Read it, comment on it, and take it the rest of the way without leaving the app.",
    points: [
      { title: "A diff pane", body: "⌘⇧D opens the changes in unified or split layout: uncommitted changes, or everything committed against a branch you choose." },
      { title: "Comments as one review", body: "Comment on line ranges and send all the comments to the agent as one review request." },
      { title: "A Git pane", body: "See the branch, upstream, pull request and its checks, and the commit history." },
      { title: "Commit to pull request", body: "Commit, push, pull, merge into the original branch, open a pull request with `gh`, or discard." },
      { title: "Open it elsewhere", body: "Open a worktree in Zed, Cursor, VS Code or the file manager." },
    ],
    sources: [{ label: "README: Git and diffs", href: `${readme.en}git-and-diffs` }],
  },
  "profiles-and-keys": {
    icon: "key",
    name: "Profiles and keys",
    short: "Several logins per CLI, keys in the OS store",
    title: "Several keys and logins per CLI, kept apart.",
    lead: "A profile is an agent plus its credentials, and optionally a config directory of its own. Keep a work key, a personal subscription and a custom endpoint for the same CLI, and pick one per session.",
    points: [
      { title: "Three ways to sign in", body: "The CLI's own sign-in, the official API with a key, or a custom provider (a base URL plus a key)." },
      { title: "Kept apart", body: "A profile with its own config directory keeps its login and history away from your usual CLI setup, and keys from your shell never leak into it." },
      { title: "Keys in the OS store", body: "API keys live in the macOS Keychain, the Windows Credential Manager or the Secret Service on Linux, and reach the agent only as environment variables at launch. The UI shows the last four characters." },
      { title: "A connection test", body: "Compare the configured model with the one the agent reports, and see the time to first text." },
      { title: "Usage limits", body: "Subscription usage limits show in the header. A profile with an API key can fall back to another key when it hits a limit, and a prompt resumes when the limit lifts." },
      { title: "MCP servers", body: "Set up MCP servers once for every profile, or per profile: local commands, or HTTP and SSE addresses. Tokens and headers stay in the OS credential store." },
    ],
    sources: [
      { label: "README: Profiles and keys", href: `${readme.en}profiles-and-keys` },
      { label: "docs/agents.md: Profiles, usage limits, MCP", href: docs.agents },
    ],
  },
  "built-in-tools": {
    icon: "terminal",
    name: "Built-in tools",
    short: "A browser pane, terminals, a file viewer",
    title: "The browser and terminal are already beside the session.",
    lead: "Open the dev server the agent started, a terminal in the session's folder, or a file it wrote, in a pane next to the conversation.",
    points: [
      { title: "A browser pane", body: "Open dev servers the agent started, or any site. It is a native webview, so sites that forbid framing work and sign-ins stay." },
      { title: "Terminals", body: "Open terminals in the session's folder." },
      { title: "A file viewer", body: "Read Markdown and local files without leaving the app." },
      { title: "Search and notifications", body: "⌘K searches sessions, and notifications tell you when a turn finishes or a permission request waits." },
      { title: "Your shortcuts, updates", body: "Change keyboard shortcuts, and update in the app." },
      { title: "An event log", body: "Every ACP message is logged, with secrets redacted." },
    ],
    sources: [{ label: "README: Built-in tools", href: `${readme.en}built-in-tools` }],
  },
  "open-artifact": {
    icon: "presentation",
    name: "Open Artifact",
    short: "Slide decks and whiteboards in a pane",
    title: "Decks and boards, beside the code.",
    lead: "Plyfold includes Open Artifact. Ask an agent that supports stdio MCP to make a slide deck or a whiteboard, then browse and edit it in the Artifacts pane.",
    points: [
      { title: "Ask in the session", body: "Ask for it in the session you are already working in. The agent makes it there." },
      { title: "Browse and edit", body: "Open the session's artifacts in the Artifacts pane, next to the session that made them." },
      { title: "Apart from the worktree", body: "Artifacts are kept per session, apart from the worktree, so your code changes stay as they are." },
    ],
    sources: [
      { label: "README: Built-in tools", href: `${readme.en}built-in-tools` },
      { label: "openartifact.net", href: "https://openartifact.net/" },
    ],
    shotAlt: "A slide deck artifact open in the Artifacts pane next to the session that made it",
  },
  plugins: {
    icon: "puzzle",
    name: "Plugins",
    short: "Commands, providers, hooks and issue sources",
    title: "Add what your team needs. Plugins run in a sandbox.",
    lead: "A plugin is a folder with a `plugin.json`. It can add slash commands, API providers, hooks and lists of issues to start from. Plyfold never runs native code from a plugin, and shows what a plugin may do before you install it.",
    points: [
      { title: "Slash commands", body: "A command is a prompt template with `{{args}}`, `{{cwd}}`, `{{branch}}` and `{{profile}}`, sent as an ordinary message. Nothing in it runs." },
      { title: "Providers", body: "An API service that Claude Code, Codex or OpenCode can use with a base URL and a key. A custom-provider profile that picks it suggests the provider's models and shows its usage." },
      { title: "Transforms", body: "A small function that turns a provider's response into its models or usage, for responses that need more than JSON Pointers." },
      { title: "Reports", body: "Read a check's output, such as tests or lint, into passed, failed and skipped counts and the failing tests, shown beside the command in Compare." },
      { title: "Hooks", body: "Run when a turn ends, a session is created, a merge starts, a comparison ends, a pull request is opened, an agent asks for permission, or the Git pane reads the branch's status. A hook before a merge can stop it with a reason." },
      { title: "Integrations", body: "Hooks reach only the hosts the plugin declares, over HTTPS. You enter keys in Settings → Plugins and Plyfold keeps them in the OS credential store (the macOS Keychain, the Windows Credential Manager or the Secret Service on Linux); a request names a key as `{{secret:name}}`, so the script never sees it." },
      { title: "Sources", body: "List items from a service, such as a repository's open issues. Pick one on the new session screen to start a session or a comparison from its title, text and link." },
    ],
    sources: [
      { label: "docs/plugin-guide.md: Writing a plugin", href: docs.pluginGuide },
      { label: "docs/plugins.md: Design", href: docs.plugins },
      { label: "examples/plugins", href: docs.pluginExamples },
      { label: "plyfold-plugins", href: docs.officialPlugins },
    ],
  },
};

const ja: Record<FeatureSlug, FeaturePage> = {
  compare: {
    icon: "scale",
    name: "候補を比べる",
    short: "同じ指示を 2〜4 個のエージェントに。各 worktree でテスト",
    title: "同じ課題を複数のエージェントに。選んだ根拠も残す。",
    lead: "新しいセッションの画面で「比較」をオンにし、プロファイルを 2〜4 個選びます。それぞれが専用の worktree で同じ指示を受け、横に並んで開きます。どの候補も同じ方法で確かめてから、選んだものをマージします。",
    points: [
      { title: "同じ指示、別々の worktree", body: "各候補は専用のブランチで作業します。リポジトリのセットアップとポートも候補ごとに用意されるので、変更が混ざりません。" },
      { title: "数字を並べて比べる", body: "候補ごとの時間、トークン、費用、変更を並べて見られます。候補の共通点と違いの要約も出せます。" },
      { title: "各 worktree で検証", body: "検証コマンド（テスト、型チェック、ビルド）を各 worktree で実行できます。結果は候補のリビジョンと結びつけて保存され、候補が変わると「古い」と表示されます。" },
      { title: "別のエージェントの意見", body: "別のエージェントに判定を頼めます。そのエージェントが各候補の差分、時間、トークン、費用を読んで、1 つを挙げます。候補ごとにレビューし、指摘を修正依頼として送ることもできます。" },
      { title: "良いところを組み合わせる", body: "複数の候補から選んだファイルを、新しい worktree にまとめられます。元の候補はそのまま残ります。" },
      { title: "マージして記録を残す", body: "選んだ候補をマージできます。過去の比較はリポジトリ、プロファイル、結果ごとに見返せます。選んだ理由を書いておくこともできます。" },
    ],
    sources: [{ label: "README: 候補を比べる", href: `${readme.ja}候補を比べる` }],
    shotAlt: "2 つの候補を比べている画面。共通点と違いの要約、判定、検証コマンドとその結果、候補ごとの時間、トークン、費用、変更が並び、隣に差分がある",
  },
  superweave: {
    icon: "workflow",
    name: "Superweave と委任",
    short: "ほかのプロファイルに任せる。1 件でも、数十件でも",
    title: "ほかのエージェントに任せる。1 件でも、数十件でも。",
    lead: "エージェントは `delegate` で別のプロファイルに 1 件の作業を任せられます。大きな作業ではエージェントが短い JavaScript を書き、Superweave がそれを実行して多数のセッションを並列に動かし、結果をまとめます。起動したセッションは、どれも普通の Plyfold のセッションです。",
    points: [
      { title: "1 件を任せる", body: "`delegate` と `list_profiles` のツールで、別のプロファイルや別のエージェントに作業を任せられます（Claude Code から Codex へ、など）。任された作業は専用の worktree で動き、頼んだセッションの下にサブエージェントのように表示されます。" },
      { title: "大きな作業は Superweave で", body: "1 つの会話に収まらない作業では、エージェントがスクリプトを書きます。Plyfold はそれを、ファイル、ネットワーク、プロセスに触れられない隔離環境で動かします。外とやり取りする手段は `plyfold` の API だけです。" },
      { title: "どのプロファイルでも、どのエージェントでも", body: "スクリプトが起動するセッションには、書いたエージェントの複製だけでなく、どのプロファイルとエージェントも使えます。各セッションは自分のプロファイルの設定で動きます。" },
      { title: "許可するまで動かない", body: "Plyfold は実行の前に、スクリプトとその入力を入力欄の上に表示します。許可と拒否のボタンは Plyfold 自身のものなので、エージェントの自動承認では始まりません。" },
      { title: "見守って、止める", body: "サイドパネルの Superweave タブに、フェーズ、各セッションの状態、プロファイル、モデル、時間、ログ、結果が出ます。停止すると、スクリプトと起動したセッションがすべて止まります。" },
      { title: "引き継げるセッション", body: "ワークフローが起動したセッションは、開く、読む、止める、差分を見る、マージする、といったいつもの操作ができます。分岐やループ、並列化はスクリプトの中で動くので、親のエージェントの文脈には入りません。" },
    ],
    sources: [
      { label: "docs/workflows.md: Superweave（英語）", href: docs.workflows },
      { label: "Changelog: 0.19.0 と 0.20.0（英語）", href: docs.changelog },
    ],
  },
  sessions: {
    icon: "panels",
    name: "セッションと入力欄",
    short: "ペインの分割、サイドチャット、タスクのキュー",
    title: "たくさんのセッションを、全部見えるところに。",
    lead: "セッションはリポジトリごとに状態つきでまとまり、自由に分割したペインで開きます。入力欄から、エージェントのモデル、モード、スラッシュコマンドを使えます。",
    points: [
      { title: "状態がひと目でわかる", body: "サイドバーにはセッションがリポジトリごとにまとまり、状態（作業中、許可待ち、無応答、待機中、停止、エラー）が出ます。" },
      { title: "ペインを自由に分割", body: "⌘\\ で右に、⌘⇧\\ で下に分割できます。セッションやペインはドラッグで並べ替え、境界をドラッグして大きさを変えられます。" },
      { title: "ターンの中身をすべて", body: "会話にはメッセージ、思考、ツールの呼び出し、インラインの差分、エージェントの計画、動いているサブエージェントが表示されます。" },
      { title: "サイドチャット", body: "⌘J でセッションの読み取り専用のフォークを横に開き、質問できます。元のセッションは作業を続けます。" },
      { title: "引き継ぎとレビュー", body: "セッションを別のプロファイルに引き継いだり、ターンごとの差分を別のエージェントにレビューさせたりできます。" },
      { title: "キュー、休止、再開", body: "タスクのキューで、決めた数ずつセッションを動かせます。使っていないセッションは休ませてメモリを空け、エージェントが `session/load` に対応していれば会話ごと開き直せます。" },
      { title: "入力欄", body: "model、effort、mode を切り替えられます（⇧⇥ で mode を順に切り替え）。エージェントが報告する場合は、コンテキストの使用量、トークン、tok/s、費用も出ます。" },
      { title: "ファイル、コマンド、添付", body: "`@` でファイルを指定し、`/` でエージェントのスラッシュコマンドを補完します。画像やファイルは ⌘U、貼り付け、ドロップで添付できます。ターンの途中に打ったメッセージは、そのターンが終わってから送られます。" },
    ],
    sources: [
      { label: "README: セッションとペイン", href: `${readme.ja}セッションとペイン` },
      { label: "README: 入力欄", href: `${readme.ja}入力欄` },
    ],
    shotAlt: "テストを実行中のセッションの横にサイドチャットを開き、元の会話についての質問に答えている画面",
  },
  "git-and-diffs": {
    icon: "gitBranch",
    name: "Git と差分",
    short: "行へのコメント、コミット、マージ、プルリクエスト",
    title: "エージェントが作業した場所で、変更を確かめる。",
    lead: "コーディングのセッションはそれぞれ専用の git worktree で動き、差分は git から作ります。差分を読んでコメントし、アプリを離れずに最後まで進められます。",
    points: [
      { title: "差分のペイン", body: "⌘⇧D で、変更を統合と左右の 2 つの表示で開きます。未コミットの変更か、選んだブランチに対するコミット済みの変更を見られます。" },
      { title: "コメントを 1 回のレビューに", body: "行の範囲にコメントを付け、まとめて 1 回のレビュー依頼としてエージェントに送れます。" },
      { title: "Git のペイン", body: "ブランチ、上流、プルリクエストとそのチェック、コミットの履歴が出ます。" },
      { title: "コミットからプルリクエストまで", body: "コミット、push、pull、元のブランチへのマージ、`gh` でのプルリクエストの作成、変更の破棄ができます。" },
      { title: "ほかのアプリで開く", body: "worktree を Zed、Cursor、VS Code、ファイルマネージャーで開けます。" },
    ],
    sources: [{ label: "README: Git と差分", href: `${readme.ja}git-と差分` }],
  },
  "profiles-and-keys": {
    icon: "key",
    name: "プロファイルとキー",
    short: "CLI ごとに複数のログイン。キーは OS に保存",
    title: "1 つの CLI に、複数のキーとログインを。混ざらずに。",
    lead: "プロファイルは、エージェントと認証情報、必要なら専用の設定ディレクトリの組み合わせです。同じ CLI に仕事用のキー、個人のサブスクリプション、カスタムのエンドポイントを持たせ、セッションごとに選べます。",
    points: [
      { title: "3 種類の認証", body: "CLI 自身のログイン、キーを使う公式 API、カスタムプロバイダー（ベース URL とキー）から選べます。" },
      { title: "混ざらない", body: "専用の設定ディレクトリを持つプロファイルは、ログインと履歴をいつもの CLI の設定と分けて保ちます。シェルのキーが入り込むこともありません。" },
      { title: "キーは OS に保存", body: "API キーは macOS のキーチェーン、Windows の資格情報マネージャー、Linux の Secret Service に保存し、起動時に環境変数としてだけエージェントに渡します。画面には末尾 4 文字だけを出します。" },
      { title: "接続テスト", body: "接続テストでは、設定したモデルと、エージェントが報告するモデルを比べ、最初の文字が出るまでの時間も確かめられます。" },
      { title: "使用量の上限", body: "サブスクリプションの使用量の上限をヘッダーに表示します。API キーのプロファイルは、上限に達したときに別のキーへ切り替えられます。上限が解除されると、Plyfold が指示を送り直します。" },
      { title: "MCP サーバー", body: "MCP サーバーは全プロファイルで共有することも、プロファイルごとに設定することもできます。指定できるのは、ローカルのコマンドか、HTTP や SSE のアドレスです。トークンやヘッダーは OS の認証情報ストアに保存します。" },
    ],
    sources: [
      { label: "README: プロファイルとキー", href: `${readme.ja}プロファイルとキー` },
      { label: "docs/agents.md（英語）", href: docs.agents },
    ],
  },
  "built-in-tools": {
    icon: "terminal",
    name: "内蔵のツール",
    short: "ブラウザ、ターミナル、ファイルビューアー",
    title: "ブラウザもターミナルも、セッションのすぐ横に。",
    lead: "エージェントが起動した dev サーバー、セッションのフォルダのターミナル、エージェントが書いたファイルを、会話の隣のペインで開けます。",
    points: [
      { title: "ブラウザのペイン", body: "エージェントが起動した dev サーバーや任意のサイトを開けます。ネイティブの WebView なので、埋め込みを禁止しているサイトも表示でき、ログインも保たれます。" },
      { title: "ターミナル", body: "セッションのフォルダでターミナルを開けます。" },
      { title: "ファイルビューアー", body: "Markdown やローカルのファイルを、アプリの中で読めます。" },
      { title: "検索と通知", body: "⌘K でセッションを検索できます。ターンの終了や許可の確認は通知でお知らせします。" },
      { title: "ショートカットと更新", body: "キーボードショートカットを変えられます。アプリ自体の更新も、アプリの中でできます。" },
      { title: "イベントログ", body: "ACP のメッセージはすべてイベントログに記録し、秘密の値は伏せます。" },
    ],
    sources: [{ label: "README: 内蔵のツール", href: `${readme.ja}内蔵のツール` }],
  },
  "open-artifact": {
    icon: "presentation",
    name: "Open Artifact",
    short: "スライドとホワイトボードをペインで",
    title: "スライドもボードも、コードの隣で。",
    lead: "Plyfold は Open Artifact を内蔵しています。stdio の MCP に対応したエージェントにスライドやホワイトボードを作らせ、Artifacts のペインで一覧と編集ができます。",
    points: [
      { title: "セッションの中で頼む", body: "作業中のセッションでそのまま頼めます。エージェントがその場で作ります。" },
      { title: "一覧と編集", body: "セッションのアーティファクトを、作ったセッションの隣の Artifacts のペインで開けます。" },
      { title: "worktree とは別に", body: "アーティファクトは worktree とは別に、セッションごとに保存されます。コードの変更とは混ざりません。" },
    ],
    sources: [
      { label: "README: 内蔵のツール", href: `${readme.ja}内蔵のツール` },
      { label: "openartifact.net", href: "https://openartifact.net/" },
    ],
    shotAlt: "セッションの横の Artifacts のペインでスライドのアーティファクトを開いている画面",
  },
  plugins: {
    icon: "puzzle",
    name: "プラグイン",
    short: "コマンド、プロバイダー、フック、issue の一覧",
    title: "チームに要るものを足す。動くのはサンドボックスの中だけ。",
    lead: "プラグインは `plugin.json` を置いたフォルダです。スラッシュコマンド、API プロバイダー、フック、作業の起点にする issue の一覧を足せます。Plyfold はプラグインのネイティブコードを動かしません。プラグインに何ができるかは、インストールの前に表示されます。",
    points: [
      { title: "スラッシュコマンド", body: "コマンドは、`{{args}}`、`{{cwd}}`、`{{branch}}`、`{{profile}}` を埋め込めるプロンプトのテンプレートです。Plyfold は展開した文面を普通のメッセージとして送り、コマンドの中身を実行しません。" },
      { title: "プロバイダー", body: "Claude Code、Codex、OpenCode がベース URL とキーで使う API サービスを足せます。カスタムプロバイダーのプロファイルでこれを選ぶと、そのサービスのモデルが候補に出て、使用量も表示されます。" },
      { title: "変換", body: "プロバイダーの応答を計算して、モデルの一覧や使用量に整える小さな関数です。JSON Pointer だけでは読み取れない応答に使います。" },
      { title: "レポート", body: "テストや lint などのチェックの出力から、成功、失敗、スキップの件数と、失敗したテストを読み取ります。読み取った結果は、比較の画面でコマンドの横に表示されます。" },
      { title: "フック", body: "フックが動くのは、ターンの終了、セッションの作成、マージの直前、比較の終了、プルリクエストの作成、エージェントの許可待ち、Git のペインがブランチの状態を読むときです。マージの直前に動くフックは、理由を添えてマージを止められます。" },
      { title: "外部連携", body: "フックが通信できる相手は、プラグインが宣言したホストだけで、通信は HTTPS に限られます。キーは 設定 → プラグイン で入力し、Plyfold が OS の認証情報ストア（macOS のキーチェーン、Windows の資格情報マネージャー、Linux の Secret Service）に預かります。リクエストではキーを `{{secret:name}}` と書くので、スクリプトがキーを読むことはありません。" },
      { title: "ソース", body: "リポジトリの未解決の issue など、サービスの項目を一覧にします。新しいセッションの画面で 1 件を選ぶと、そのタイトル、本文、リンクを使ってセッションや比較を始められます。" },
    ],
    sources: [
      { label: "docs/plugin-guide.md: プラグインの作り方（英語）", href: docs.pluginGuide },
      { label: "docs/plugins.md: 設計（英語）", href: docs.plugins },
      { label: "examples/plugins", href: docs.pluginExamples },
      { label: "plyfold-plugins", href: docs.officialPlugins },
    ],
  },
};

const zhCN: Record<FeatureSlug, FeaturePage> = {
  compare: {
    icon: "scale",
    name: "比较候选",
    short: "同一指令交给 2 到 4 个智能体，在每个 worktree 中测试",
    title: "把同一任务交给多个智能体，并保留选择的依据。",
    lead: "在新建会话界面中打开“比较”，选择 2 到 4 个配置文件。每个配置文件会在自己的 worktree 中收到相同的指令，并排打开。用同样的方式检验每个候选，再合并你选中的那个。",
    points: [
      { title: "相同指令，独立 worktree", body: "每个候选都在自己的分支上工作，并有各自的仓库初始化和端口，更改不会混在一起。" },
      { title: "并排比较数据", body: "查看每个候选的耗时、令牌、费用和更改，以及候选之间共同点与差异的摘要。" },
      { title: "在每个 worktree 中验证", body: "在每个 worktree 中运行验证命令（测试、类型检查、构建）。结果与候选的版本绑定保存，候选发生变化后会标记为过期。" },
      { title: "另一个智能体的意见", body: "请另一个智能体给出判定：它读取每个候选的差异、耗时、令牌和费用，并选出一个。也可以逐个审查候选，把发现作为修改请求发回。" },
      { title: "组合各自的长处", body: "把多个候选中选中的文件合并到新的 worktree 中。原来的候选仍然保留。" },
      { title: "合并并保留记录", body: "合并你选中的候选。过去的比较可以按仓库、配置文件和结果浏览，也可以记下选择的理由。" },
    ],
    sources: [{ label: "README：比较候选", href: `${readme["zh-CN"]}比较候选` }],
    shotAlt: "比较两个候选的界面：共同点与差异的摘要、判定、验证命令及其结果，以及每个候选的耗时、令牌、费用和更改，旁边是差异",
  },
  superweave: {
    icon: "workflow",
    name: "Superweave 与委派",
    short: "把工作交给其他配置文件，一个或许多个",
    title: "把工作交给其他智能体，一个任务或几十个。",
    lead: "智能体可以用 `delegate` 把一个任务交给另一个配置文件；面对更大的工作，它可以写一段简短的 JavaScript，由 Superweave 运行，并行启动许多会话并汇总结果。它们启动的每个会话都是普通的 Plyfold 会话。",
    points: [
      { title: "委派一个任务", body: "通过 `delegate` 和 `list_profiles` 工具，智能体可以把任务交给另一个配置文件，甚至另一个智能体（例如从 Claude Code 交给 Codex）。任务在自己的 worktree 中运行，像子智能体一样显示在发起的会话下方。" },
      { title: "大型工作交给 Superweave", body: "对于一次对话容纳不下的工作，智能体会写一个脚本。Plyfold 在隔离的运行时中执行它，无法访问文件系统、网络或进程；它与外部交互的唯一途径是 `plyfold` API。" },
      { title: "任意配置文件，任意智能体", body: "脚本启动的会话可以使用任意配置文件和智能体，而不只是编写脚本的智能体的副本。每个会话都按自己配置文件的设置运行。" },
      { title: "未经允许不会运行", body: "运行前，Plyfold 会在输入框上方显示脚本及其输入。允许和拒绝按钮属于 Plyfold 自身，因此智能体的自动批准无法启动它。" },
      { title: "查看与停止", body: "侧边面板的 Superweave 标签页显示各阶段、每个会话的状态、配置文件、模型和耗时，以及日志和结果。停止会结束脚本及其启动的所有会话。" },
      { title: "可以接手的会话", body: "工作流启动的会话可以像平常一样打开、阅读、停止、查看差异并合并。分支、循环和并行都在脚本中运行，不会占用父智能体的上下文。" },
    ],
    sources: [
      { label: "docs/workflows.md：Superweave（英文）", href: docs.workflows },
      { label: "Changelog：0.19.0 与 0.20.0（英文）", href: docs.changelog },
    ],
  },
  sessions: {
    icon: "panels",
    name: "会话与输入框",
    short: "拆分窗格、侧边对话、任务队列",
    title: "同时运行许多会话，每一个都看得见。",
    lead: "会话按仓库分组并显示状态，在可任意拆分的窗格中打开。输入框提供智能体的模型、模式和斜杠命令。",
    points: [
      { title: "状态一目了然", body: "侧边栏按仓库对会话分组，并显示状态（运行中、等待授权、无响应、空闲、已停止、错误）。" },
      { title: "任意拆分窗格", body: "⌘\\ 向右拆分，⌘⇧\\ 向下拆分。拖动会话和窗格即可重新排列，拖动边界可调整大小。" },
      { title: "完整的一轮", body: "对话中显示消息、思考过程、工具调用、内联差异、智能体的计划以及正在运行的子智能体。" },
      { title: "侧边对话", body: "⌘J 在旁边打开会话的只读分叉，用来提问，原会话继续工作。" },
      { title: "交接与审查", body: "可以把会话交接给另一个配置文件，或让另一个智能体审查每一轮的差异。" },
      { title: "排队、休眠与重新打开", body: "任务队列按设定的数量运行会话。空闲的会话可以休眠以释放内存；如果智能体支持 `session/load`，重新打开时对话也会恢复。" },
      { title: "输入框", body: "切换 model、effort 和 mode（⇧⇥ 依次切换 mode）。智能体提供相关数据时，还会显示上下文用量、令牌、tok/s 和费用。" },
      { title: "文件、命令与附件", body: "输入 `@` 引用文件，输入 `/` 补全智能体的斜杠命令。可以通过 ⌘U、粘贴或拖放附加图片和文件。一轮进行中输入的消息会在本轮结束后发送。" },
    ],
    sources: [
      { label: "README：会话与窗格", href: `${readme["zh-CN"]}会话与窗格` },
      { label: "README：输入框", href: `${readme["zh-CN"]}输入框` },
    ],
    shotAlt: "正在运行测试的会话旁边打开了侧边对话，回答关于主对话的问题",
  },
  "git-and-diffs": {
    icon: "gitBranch",
    name: "Git 与差异",
    short: "行评论、提交、合并、拉取请求",
    title: "在智能体工作的地方检查更改。",
    lead: "每个编码会话都在自己的 git worktree 中工作，差异由 git 生成。阅读、评论，并在应用内完成后续步骤。",
    points: [
      { title: "差异窗格", body: "⌘⇧D 以统一或左右布局打开更改：未提交的更改，或相对于所选分支已提交的全部更改。" },
      { title: "评论汇成一次审查", body: "对行范围添加评论，并作为一次审查请求发送给智能体。" },
      { title: "Git 窗格", body: "显示分支、上游、拉取请求及其检查结果，以及提交历史。" },
      { title: "从提交到拉取请求", body: "可以提交、推送、拉取、合并到原分支、用 `gh` 创建拉取请求，或丢弃更改。" },
      { title: "在其他应用中打开", body: "可以在 Zed、Cursor、VS Code 或文件管理器中打开 worktree。" },
    ],
    sources: [{ label: "README：Git 与差异", href: `${readme["zh-CN"]}git-与差异` }],
  },
  "profiles-and-keys": {
    icon: "key",
    name: "配置文件与密钥",
    short: "每个 CLI 多个登录，密钥存在系统中",
    title: "一个 CLI，多个密钥和登录，互不混淆。",
    lead: "配置文件由智能体、凭据以及可选的独立配置目录组成。可以为同一个 CLI 准备工作用的密钥、个人订阅和自定义端点，并为每个会话选择其一。",
    points: [
      { title: "三种认证方式", body: "CLI 自身的登录、使用密钥的官方 API，或自定义提供商（基础 URL 加密钥）。" },
      { title: "彼此隔离", body: "拥有独立配置目录的配置文件，会把登录和历史与平时的 CLI 设置分开，shell 中的密钥也不会混入。" },
      { title: "密钥存在系统中", body: "API 密钥保存在 macOS 钥匙串、Windows 凭据管理器或 Linux 的 Secret Service 中，仅在启动时以环境变量传给智能体。界面只显示最后四个字符。" },
      { title: "连接测试", body: "比较设置的模型和智能体实际报告的模型，并查看首个文本出现所需的时间。" },
      { title: "用量上限", body: "标题栏显示订阅的用量上限。使用 API 密钥的配置文件达到上限时可以切换到另一个密钥，上限解除后会重新发送指令。" },
      { title: "MCP 服务器", body: "MCP 服务器可以在所有配置文件间共享，也可以按配置文件单独设置：本地命令，或 HTTP 和 SSE 地址。令牌和请求头保存在系统的凭据存储中。" },
    ],
    sources: [
      { label: "README：配置文件与密钥", href: `${readme["zh-CN"]}配置文件与密钥` },
      { label: "docs/agents.md（英文）", href: docs.agents },
    ],
  },
  "built-in-tools": {
    icon: "terminal",
    name: "内置工具",
    short: "浏览器窗格、终端、文件查看器",
    title: "浏览器和终端就在会话旁边。",
    lead: "在对话旁边的窗格中打开智能体启动的开发服务器、会话文件夹中的终端，或它写下的文件。",
    points: [
      { title: "浏览器窗格", body: "打开智能体启动的开发服务器或任意网站。它使用原生 WebView，因此禁止嵌入的网站也能显示，登录状态也会保留。" },
      { title: "终端", body: "在会话的文件夹中打开终端。" },
      { title: "文件查看器", body: "在应用内阅读 Markdown 和本地文件。" },
      { title: "搜索与通知", body: "⌘K 搜索会话；轮次结束或有授权请求时会发出通知。" },
      { title: "快捷键与更新", body: "可以自定义键盘快捷键，并在应用内更新。" },
      { title: "事件日志", body: "所有 ACP 消息都会写入事件日志，其中的机密信息会被隐藏。" },
    ],
    sources: [{ label: "README：内置工具", href: `${readme["zh-CN"]}内置工具` }],
  },
  "open-artifact": {
    icon: "presentation",
    name: "Open Artifact",
    short: "在窗格中查看幻灯片和白板",
    title: "幻灯片和白板，就在代码旁边。",
    lead: "Plyfold 内置 Open Artifact。让支持 stdio MCP 的智能体制作幻灯片或白板，然后在 Artifacts 窗格中浏览和编辑。",
    points: [
      { title: "在会话中提出", body: "直接在正在工作的会话中提出，智能体就在那里制作。" },
      { title: "浏览与编辑", body: "在制作它的会话旁边的 Artifacts 窗格中打开该会话的制品。" },
      { title: "与 worktree 分开", body: "制品按会话保存，与 worktree 分开，不会与代码更改混在一起。" },
    ],
    sources: [
      { label: "README：内置工具", href: `${readme["zh-CN"]}内置工具` },
      { label: "openartifact.net", href: "https://openartifact.net/" },
    ],
    shotAlt: "在会话旁边的 Artifacts 窗格中打开的幻灯片制品",
  },
  plugins: {
    icon: "puzzle",
    name: "插件",
    short: "命令、提供商、钩子和 issue 列表",
    title: "按团队所需扩展。插件只在沙箱中运行。",
    lead: "插件是一个包含 `plugin.json` 的文件夹，可以添加斜杠命令、API 提供商、钩子，以及可作为工作起点的 issue 列表。Plyfold 从不运行插件中的原生代码，并会在安装前显示插件能做什么。",
    points: [
      { title: "斜杠命令", body: "命令是一个提示词模板，可以使用 `{{args}}`、`{{cwd}}`、`{{branch}}` 和 `{{profile}}`，展开后作为普通消息发送。其中的内容不会被执行。" },
      { title: "提供商", body: "添加一个 API 服务，供 Claude Code、Codex 或 OpenCode 通过基础 URL 和密钥使用。选择它的自定义提供商配置文件会提示该服务的模型，并显示其用量。" },
      { title: "转换", body: "一个小函数，把提供商的响应整理成模型列表或用量，用于仅靠 JSON Pointer 无法读取的响应。" },
      { title: "报告", body: "从测试或 lint 等检查的输出中读取通过、失败和跳过的数量以及失败的测试，显示在“比较”中对应命令的旁边。" },
      { title: "钩子", body: "在回合结束、会话创建、合并开始前、比较结束、创建拉取请求、智能体请求授权，或 Git 窗格读取分支状态时运行。合并前的钩子可以附上理由阻止合并。" },
      { title: "外部集成", body: "钩子只能通过 HTTPS 访问插件声明的主机。密钥在 设置 → 插件 中输入，由 Plyfold 保存在系统的凭据存储中（macOS 钥匙串、Windows 凭据管理器或 Linux 的 Secret Service）；请求中以 `{{secret:name}}` 引用密钥，脚本永远读不到它。" },
      { title: "来源", body: "列出服务中的条目，例如仓库中未关闭的 issue。在新会话界面中选择一项，即可用它的标题、正文和链接开始会话或比较。" },
    ],
    sources: [
      { label: "docs/plugin-guide.md：编写插件（英文）", href: docs.pluginGuide },
      { label: "docs/plugins.md：设计（英文）", href: docs.plugins },
      { label: "examples/plugins", href: docs.pluginExamples },
      { label: "plyfold-plugins", href: docs.officialPlugins },
    ],
  },
};

export const featurePages: Record<Locale, Record<FeatureSlug, FeaturePage>> = { en, ja, "zh-CN": zhCN };

/** Page chrome shared by the feature and agents pages. */
export const pageChrome: Record<Locale, { features: string; sources: string; previous: string; next: string; ctaTitle: string }> = {
  en: { features: "Features", sources: "Sources", previous: "Previous", next: "Next", ctaTitle: "Try it on your own repository." },
  ja: { features: "機能", sources: "出典", previous: "前へ", next: "次へ", ctaTitle: "自分のリポジトリで試してみてください。" },
  "zh-CN": { features: "功能", sources: "来源", previous: "上一项", next: "下一项", ctaTitle: "在你自己的仓库中试试看。" },
};

// ---- Agents page (docs/agents.md, README "Supported agents") ----

export type AgentId = "claude-code" | "codex" | "opencode" | "antigravity";

export interface AgentEntry {
  id: AgentId;
  name: string;
  start: string;
  signIn: string;
  profiles: string;
  notes: string[];
}

export interface AgentsPage {
  name: string;
  title: string;
  lead: string;
  labels: { start: string; signIn: string; profiles: string; notes: string };
  agents: AgentEntry[];
  more: { title: string; body: string; points: string[] };
  sources: Source[];
}

const enAgents: AgentsPage = {
  name: "Agents",
  title: "The CLIs you already use, over ACP.",
  lead: "Plyfold does not run an agent loop of its own. It starts each agent as an ACP server over stdio, shows what it does, answers its permission requests and handles the git side.",
  labels: { start: "How Plyfold starts it", signIn: "Sign-in", profiles: "Separate profiles", notes: "Notes" },
  agents: [
    { id: "claude-code", name: "Claude Code", start: "The ACP adapter, fetched by `npx` on first use", signIn: "The CLI's own sign-in, an API key, or a custom provider", profiles: "A config directory of its own (`CLAUDE_CONFIG_DIR`)", notes: ["Usage limits can be checked per config directory"] },
    { id: "codex", name: "Codex", start: "The ACP adapter, fetched by `npx` on first use", signIn: "The CLI's own sign-in, an API key, or a custom provider", profiles: "A config directory of its own (`CODEX_HOME`)", notes: ["Usage limits can be checked per config directory"] },
    { id: "opencode", name: "OpenCode", start: "`opencode acp`", signIn: "The CLI's own sign-in, or keys per profile", profiles: "A data directory of its own (`XDG_DATA_HOME`)", notes: ["Install `opencode` first and put it on your `PATH`"] },
    { id: "antigravity", name: "Antigravity", start: "Downloaded from the ACP Registry the first time a session needs it, and checked against the registry's SHA-256", signIn: "Sign in once in a terminal with `agy`; Plyfold reuses that login. Or a Gemini API key", profiles: "A config directory of its own (`GEMINI_HOME`), so each profile can sign in with its own Google account", notes: ["The first start needs the network", "It has no fork, so there is no side chat", "It replaces Gemini CLI as the built-in Google agent; Gemini CLI can still be added from the ACP Registry"] },
  ],
  more: {
    title: "Add more agents",
    body: "Add agents from the ACP Registry in Profiles → Add agents, or define any ACP agent in `config.toml`.",
    points: [
      "Agents started through npx or uvx are pinned to the registry's version",
      "Agents that ship as binaries are downloaded and checked against the registry's SHA-256",
    ],
  },
  sources: [
    { label: "README: Supported agents", href: `${readme.en}supported-agents` },
    { label: "docs/agents.md", href: docs.agents },
    { label: "ACP Registry", href: "https://agentclientprotocol.com/registry" },
  ],
};

const jaAgents: AgentsPage = {
  name: "エージェント",
  title: "いつもの CLI を、ACP でそのまま。",
  lead: "Plyfold は独自のエージェントループを持ちません。各エージェントを stdio の ACP サーバーとして起動し、その動きを表示し、許可の確認に答え、git の作業を受け持ちます。",
  labels: { start: "Plyfold の起動方法", signIn: "ログイン", profiles: "プロファイルの分離", notes: "注意" },
  agents: [
    { id: "claude-code", name: "Claude Code", start: "ACP アダプター。初回に `npx` で取得します", signIn: "CLI 自身のログイン、API キー、カスタムプロバイダー", profiles: "専用の設定ディレクトリ（`CLAUDE_CONFIG_DIR`）", notes: ["使用量の上限を設定ディレクトリごとに確認できます"] },
    { id: "codex", name: "Codex", start: "ACP アダプター。初回に `npx` で取得します", signIn: "CLI 自身のログイン、API キー、カスタムプロバイダー", profiles: "専用の設定ディレクトリ（`CODEX_HOME`）", notes: ["使用量の上限を設定ディレクトリごとに確認できます"] },
    { id: "opencode", name: "OpenCode", start: "`opencode acp`", signIn: "CLI 自身のログイン、またはプロファイルごとのキー", profiles: "専用のデータディレクトリ（`XDG_DATA_HOME`）", notes: ["先に `opencode` を入れて、`PATH` に通しておいてください"] },
    { id: "antigravity", name: "Antigravity", start: "初めてセッションで使うときに ACP Registry からダウンロードし、Registry の SHA-256 で確認します", signIn: "ターミナルで一度 `agy` でログインすれば、Plyfold がそれを使います。Gemini の API キーも使えます", profiles: "専用の設定ディレクトリ（`GEMINI_HOME`）。プロファイルごとに別の Google アカウントでログインできます", notes: ["初回の起動にはネットワークが必要です", "fork に対応していないため、サイドチャットは使えません", "Google のエージェントとして Gemini CLI に代わって内蔵されました。Gemini CLI は ACP Registry から追加できます"] },
  ],
  more: {
    title: "エージェントを追加する",
    body: "プロファイル → エージェントを追加 から、ACP Registry のエージェントを追加できます。`config.toml` で任意の ACP エージェントを定義することもできます。",
    points: [
      "npx や uvx で起動するエージェントは、Registry に載っているバージョンに固定されます",
      "バイナリで配布されるエージェントは、ダウンロードして Registry の SHA-256 で確認します",
    ],
  },
  sources: [
    { label: "README: 対応しているエージェント", href: `${readme.ja}対応しているエージェント` },
    { label: "docs/agents.md（英語）", href: docs.agents },
    { label: "ACP Registry", href: "https://agentclientprotocol.com/registry" },
  ],
};

const zhAgents: AgentsPage = {
  name: "智能体",
  title: "沿用你已在用的 CLI，通过 ACP 接入。",
  lead: "Plyfold 没有自己的智能体循环。它把每个智能体作为基于 stdio 的 ACP 服务器启动，显示它的工作过程，处理它的授权请求，并负责 git 相关的工作。",
  labels: { start: "Plyfold 的启动方式", signIn: "登录", profiles: "配置文件隔离", notes: "注意事项" },
  agents: [
    { id: "claude-code", name: "Claude Code", start: "ACP 适配器，首次使用时由 `npx` 获取", signIn: "CLI 自身的登录、API 密钥或自定义提供商", profiles: "独立的配置目录（`CLAUDE_CONFIG_DIR`）", notes: ["可以按配置目录查看用量上限"] },
    { id: "codex", name: "Codex", start: "ACP 适配器，首次使用时由 `npx` 获取", signIn: "CLI 自身的登录、API 密钥或自定义提供商", profiles: "独立的配置目录（`CODEX_HOME`）", notes: ["可以按配置目录查看用量上限"] },
    { id: "opencode", name: "OpenCode", start: "`opencode acp`", signIn: "CLI 自身的登录，或按配置文件设置的密钥", profiles: "独立的数据目录（`XDG_DATA_HOME`）", notes: ["需先安装 `opencode` 并加入 `PATH`"] },
    { id: "antigravity", name: "Antigravity", start: "会话首次需要时从 ACP Registry 下载，并用 Registry 的 SHA-256 校验", signIn: "在终端中用 `agy` 登录一次，Plyfold 会沿用该登录。也可以使用 Gemini API 密钥", profiles: "独立的配置目录（`GEMINI_HOME`），每个配置文件可以用不同的 Google 账号登录", notes: ["首次启动需要联网", "不支持分叉，因此无法使用侧边对话", "它取代 Gemini CLI 成为内置的 Google 智能体；Gemini CLI 仍可从 ACP Registry 添加"] },
  ],
  more: {
    title: "添加更多智能体",
    body: "在配置文件 → 添加智能体中，可以从 ACP Registry 添加智能体。也可以在 `config.toml` 中定义任意 ACP 智能体。",
    points: [
      "通过 npx 或 uvx 启动的智能体固定为 Registry 中的版本",
      "以二进制分发的智能体会被下载并用 Registry 的 SHA-256 校验",
    ],
  },
  sources: [
    { label: "README：支持的智能体", href: `${readme["zh-CN"]}支持的智能体` },
    { label: "docs/agents.md（英文）", href: docs.agents },
    { label: "ACP Registry", href: "https://agentclientprotocol.com/registry" },
  ],
};

export const agentsPages: Record<Locale, AgentsPage> = { en: enAgents, ja: jaAgents, "zh-CN": zhAgents };
