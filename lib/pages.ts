// Copy for the feature pages (/features/<slug>) and the agents page (/agents), in every locale.
// Facts come from Plyfold's README Features section, docs/workflows.md, docs/agents.md and CHANGELOG.md.
// Leave out: version numbers of the ACP adapters, numeric limits outside docs/workflows.md, a
// workflow's limits other than those in docs/workflows.md, and plugin
// numbers other than those in the Reference of docs/plugin-guide.md. Text in `backticks` renders as
// inline code.

import { jaSpacing } from "./jaSpacing.ts";
import type { Locale } from "./i18n.ts";

export const featureSlugs = [
  "compare",
  "workflows",
  "sessions",
  "remote",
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
  remote: `${blob}/docs/remote.md`,
  server: `${blob}/docs/server.md`,
  pullRequests: `${blob}/docs/pull-requests.md`,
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
    lead: "On the new session screen, choose Parallel compare and pick 2 to 4 profiles. Each gets the same prompt in a worktree of its own, and they open side by side. You check every candidate the same way, then merge the one you pick.",
    points: [
      { title: "Same prompt, separate worktrees", body: "Each candidate works on a branch of its own, with the repository's setup and a port of its own, so their changes never mix." },
      { title: "Numbers side by side", body: "See each candidate's time, tokens, cost and changes, and a summary of what the candidates share and where they differ." },
      { title: "Your checks in every worktree", body: "Run verification commands (tests, a type check, a build) in each worktree. Results are kept with the candidate's revision and marked stale when it changes." },
      { title: "A second opinion", body: "Ask another agent for a verdict: it reads every candidate's diff, time, tokens and cost and names one. Or review each candidate and send the findings back as a revision request." },
      { title: "Combine the best parts", body: "Pick changes hunk by hunk and gather them in a new candidate. Plyfold tries your picks on a throwaway copy first and marks what applies and what conflicts. The original candidates stay as they were." },
      { title: "Merge or open a PR, and keep the record", body: "Merge the candidate you pick, or open a pull request with a title and description drafted from the comparison. Past comparisons stay browsable by repository, profile and outcome, with the reason for the pick if you wrote one." },
    ],
    sources: [{ label: "README: Compare candidates", href: `${readme.en}compare-candidates` }],
    shotAlt: "Comparing two candidates: the verdict, the verification commands, and each candidate's time, tokens, cost, changes and check results",
  },
  workflows: {
    icon: "workflow",
    name: "Workflows and delegation",
    short: "Hand work to other profiles, one task or many",
    title: "Hand work to other agents, one task or dozens.",
    lead: "An agent can hand one task to another profile with `delegate`, write a short program that runs many sessions as a workflow, or start an Ultra Workflow, where an orchestrator agent plans the work itself. Every session they start is an ordinary Plyfold session.",
    points: [
      { title: "Delegate one task", body: "With `delegate` and `list_profiles`, an agent hands a task to another profile, even another agent (Claude Code to Codex, for example). It runs in its own worktree and shows under the session that asked. It edits files there but runs no commands unless the agent asks for full access, and as a rule Plyfold asks you before that." },
      { title: "A workflow for known steps", body: "For work too large for one conversation, the agent writes a script. Plyfold runs it in an isolated runtime with no file system, network or process access; its only way out is the `plyfold` API." },
      { title: "An Ultra Workflow for a goal", body: "When the steps cannot be written down in advance, give a goal and limits. An orchestrator session plans tasks with dependencies, starts a session for each, checks them with the commands you declared and reports back." },
      { title: "The plan as a map", body: "An Ultra Workflow has a tab of its own. Its tasks stand in the order they can run, with lines for what each waits on, and the questions to you, the goal and the result above. Attach files and images to the goal, and carry the work on after it ends." },
      { title: "Checked, then allowed", body: "Plyfold tries a script against stand-ins before you see it, so a syntax error or an unknown profile goes back to the agent. You then allow or deny it on Plyfold's own card; an agent's auto-approval cannot start it. An Ultra Workflow you start yourself runs at once, within the limits you set." },
      { title: "Limits Plyfold enforces", body: "Pick the sandbox its sessions run in: Read-only, Workspace write or Full access. At these three levels, the edit tools change files only inside each session's worktree. A fourth, Unrestricted, lifts that; only you can choose it, after a warning. Allowed profiles, commands, a token budget and the number of sessions are limits too." },
      { title: "Sessions you can take over", body: "Any profile and agent can do the work. Open a session a workflow started, read it, stop it, review its diff and merge it with the tools you already use." },
    ],
    sources: [
      { label: "docs/workflows.md", href: docs.workflows },
      { label: "Changelog: 0.27.0, 0.28.0 and 0.33.0", href: docs.changelog },
    ],
  },
  sessions: {
    icon: "panels",
    name: "Sessions and composer",
    short: "Split panes, side chat, a task queue",
    title: "Many sessions at once, each one in view.",
    lead: "Sessions are grouped by repository with their status, and open in panes you split any way. The composer gives you the agent's models, modes and slash commands.",
    points: [
      { title: "Start from GitHub", body: "Choose an issue, a pull request or a branch from a list, or paste a link. Plyfold clones the repository or uses the copy you have, and puts an issue's text in the message box for you to read before sending. Listing your own repositories needs the GitHub CLI signed in." },
      { title: "Status at a glance", body: "The sidebar groups sessions by repository and shows each one's status: Working, Waiting for permission, Stalled, Idle, Stopped or Error." },
      { title: "Split any pane", body: "Split right with ⌘\\ or down with ⌘⇧\\, drag sessions and panes to rearrange them, and resize by dragging the boundaries." },
      { title: "Views in tabs", body: "A view is an arrangement of panes with a tab of its own in the title bar. Drag the tabs to reorder them, open an empty view with + or ⌘⇧N, and go to one by its place with ⌃⌘1 to ⌃⌘9." },
      { title: "The whole turn", body: "The transcript shows messages, thoughts, tool calls, inline diffs, the agent's plan and running subagents." },
      { title: "Reply to a message", body: "Select part of a message, yours or the agent's, and press Reply, or reply to all of it. The quote goes to the agent with what you write, and leads back to where it was said." },
      { title: "Side chat", body: "⌘J asks about a session in a read-only fork beside it, while the session keeps working." },
      { title: "Needs you", body: "One inbox (⌘⇧I) for everything waiting on you across sessions: permission requests, questions, workflows to allow, errors and failed checks. Answer most of them right there." },
      { title: "Rewind and fork", body: "Continue in a new session from just before a message, or from right after a reply, with the worktree's files as they were. The original session stays as it is." },
      { title: "Start the context over", body: "`/clear` starts the conversation over in the same session, with the same folder, branch, model and mode. With `/handoff`, the agent writes a note first. You can edit it, and it goes along with your next message. The earlier conversation stays within reach." },
      { title: "Hand over and review", body: "Hand a session over to another profile, or have another agent review each turn's diff." },
      { title: "Queue, rest and reopen", body: "A task queue runs a set number of sessions at a time. Suspend an idle session to free memory and resume it later. Each session brings back the panes you had open around it." },
      { title: "The composer", body: "Switch model, effort and mode (⇧⇥ cycles modes), with context usage, tokens, tok/s and cost where the agent reports them." },
      { title: "Files, commands, attachments", body: "`@` mentions a file, `/` lists the agent's slash commands. Attach images and files with ⌘U, by pasting or by dropping them. Messages typed during a turn wait and go when it ends." },
    ],
    sources: [
      { label: "README: Sessions and panes", href: `${readme.en}sessions-and-panes` },
      { label: "README: Composer", href: `${readme.en}composer` },
    ],
    shotAlt: "A session running tests with a side chat open beside it, answering a question about the main conversation",
  },
  remote: {
    icon: "smartphone",
    name: "Plyfold Remote",
    short: "Your sessions on a phone or another computer",
    title: "Step away. Your sessions come along.",
    lead: "Open Plyfold in your phone's browser to read what the agents are doing, answer what they ask and send the next message. The page is served by your own computer, over your own Tailscale network. No account, and no server run by Plyfold's makers. Remote is in beta.",
    points: [
      { title: "Answer from where you are", body: "Permissions, questions and workflows to allow wait under Needs you, the same as on the computer. When both answer, the first answer counts." },
      { title: "Read the whole story", body: "Conversations with their photos, changed files and diffs, and the progress of workflows." },
      { title: "Send the next message", body: "Start a session in a folder you have worked in before. Send messages and photos, use `@` and slash commands, switch the mode, model and effort, or stop the agent. Comment on the lines of a diff and send the comments together." },
      { title: "Encrypted notifications", body: "Your computer sends them straight to the push service of the phone's browser maker, encrypted for your phone. None come while you are using the computer." },
      { title: "Off first, then read-only", body: "Turn it on in Plyfold Remote, from the icons at the left edge; Plyfold sets up its part in Tailscale. A phone pairs with a 6-digit code and is approved on the computer. It can only read until you give it more: Read and write, or Full access, which adds commit, push, pull requests and merge. Unpair a phone or turn Remote off at any time." },
      { title: "One phone, several computers", body: "Add your other computers in the phone's settings, and keep the one icon on the Home Screen. Waiting requests come together in one list. The phone connects to each computer directly, so the others work while one is asleep." },
      { title: "Two computers, side by side", body: "Link two of your computers, and each shows the other's sessions in its sidebar, with files, Git and terminals. Name a linked computer with `@` and your agent hands it work there. Linked computers can do everything on each other, so link only your own." },
      { title: "No screen needed", body: "Install Plyfold Server on a Linux machine of your own, x64 or ARM64, and run sessions there from your phone or a linked computer. It needs no desktop, and it can start with the machine." },
    ],
    sources: [
      { label: "docs/remote.md", href: docs.remote },
      { label: "docs/server.md", href: docs.server },
    ],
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
      { title: "One next step", body: "The Git pane puts one step forward: commit, push and create the PR, sync, resolve a conflict, fix failing checks, or clean up once merged. When there is nothing to do, it says why." },
      { title: "Commit to pull request", body: "The commit box is always at the top, and the session's agent can write the message. Push and create the PR in one step with `gh`, or merge into the start branch." },
      { title: "Hand the trouble back", body: "Have the agent resolve a conflict or fix failing checks. Or pick failed checks, with the end of their logs, and review comments, and put them in the message box. Nothing is sent until you have read it and press send." },
      { title: "Setup kept in the repository", body: "`.plyfold.yaml` declares setup commands, the start branch and the default checks; `.worktreeinclude` lists untracked files to copy. Setup commands run only after you allow them." },
      { title: "Open it elsewhere", body: "Open a worktree in Zed, Cursor, VS Code or the file manager." },
    ],
    sources: [
      { label: "README: Git and diffs", href: `${readme.en}git-and-diffs` },
      { label: "docs/pull-requests.md", href: docs.pullRequests },
    ],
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
      { title: "Usage limits", body: "Subscription usage limits show in the status bar. A profile with an API key can fall back to another key when it hits a limit, and a prompt resumes when the limit lifts." },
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
    short: "A browser, terminals, a file explorer and editor",
    title: "The browser, terminal and files, beside the session.",
    lead: "Open the dev server the agent started, a terminal in the session's folder, or a file it wrote, in a pane next to the conversation.",
    points: [
      { title: "A browser pane", body: "Open dev servers the agent started, or any site. It is a native webview, so sites that forbid framing work and sign-ins stay." },
      { title: "Terminals", body: "Open terminals in the session's folder." },
      { title: "A file explorer", body: "Browse the session's whole working folder, with changed files marked. Search names or contents, or jump to a file with ⌘P. PDF, SVG, video, audio and CSV files open too." },
      { title: "Ask about lines", body: "Select lines in a file and ask the session's agent to explain, review or fix them. Requests from several files go as one message." },
      { title: "A Markdown editor", body: "Edit Markdown with slash commands and movable blocks. If the agent changes the same file, both edits are merged line by line; where they overlap, you choose." },
      { title: "Search and notifications", body: "⌘K searches sessions, comparisons and recent files, and notifications tell you when a turn finishes or a permission request waits." },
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
    lead: "Plyfold includes Open Artifact. Ask an agent that supports stdio MCP to make a slide deck or a whiteboard, then browse and edit it next to the conversation.",
    points: [
      { title: "Ask in the session", body: "Ask for it in the session you are already working in. The agent makes it there." },
      { title: "Browse and edit", body: "Open the session's artifacts in the Browser pane, next to the session that made them." },
      { title: "Apart from the worktree", body: "Artifacts are kept per session, apart from the worktree, so your code changes stay as they are." },
    ],
    sources: [
      { label: "README: Built-in tools", href: `${readme.en}built-in-tools` },
      { label: "openartifact.net", href: "https://openartifact.net/" },
    ],
    shotAlt: "A slide deck artifact open next to the session that made it",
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
      { title: "Integrations", body: "Hooks reach only the hosts the plugin declares, over HTTPS. You enter keys on the Plugins screen and Plyfold keeps them in the OS credential store (the macOS Keychain, the Windows Credential Manager or the Secret Service on Linux); a request names a key as `{{secret:name}}`, so the script never sees it." },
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
    short: "同じ指示を 2〜4 つのエージェントに。各 worktree でテスト",
    title: "同じ課題を複数のエージェントに。選んだ根拠も残す。",
    lead: "新しいセッションの画面で「並列比較」を選んで、プロファイルを 2〜4 個指定します。各候補は専用の worktree で同じ指示を受け取って、横に並んで開きます。どの候補も同じ手順で確かめてから、選んだものをマージします。",
    points: [
      { title: "同じ指示、別々の worktree", body: "各候補は専用のブランチで作業します。リポジトリのセットアップとポートも候補ごとに用意されるので、変更が混ざりません。" },
      { title: "数字を並べて比べる", body: "候補ごとの時間、トークン、費用、変更を並べて見られます。候補の共通点と違いの要約も出せます。" },
      { title: "各 worktree で検証", body: "検証コマンド（テスト、型チェック、ビルド）を各 worktree で実行できます。結果は候補のリビジョンに結びつけて保存されるので、候補が変わると、もう一度実行が必要だと表示されます。" },
      { title: "別のエージェントの意見", body: "別のエージェントに判定を頼めます。判定役が各候補の差分、時間、トークン、費用を読んで、おすすめを 1 つ挙げます。候補ごとのレビューを頼んで、指摘を修正依頼として送ることもできます。" },
      { title: "良いところを組み合わせる", body: "変更をハンク単位で選んで、新しい候補にまとめられます。選んだ変更は Plyfold が使い捨てのコピーで先に試して、取り込めるものと衝突するものを表示します。元の候補はそのまま残ります。" },
      { title: "マージか PR。記録も残る", body: "選んだ候補をマージするか、プルリクエストを作成できます。タイトルと本文は、比較の内容をもとに用意されます。過去の比較はリポジトリ、プロファイル、結果ごとに見返せます。選んだ理由を書いておくこともできます。" },
    ],
    sources: [{ label: "README: 候補を比べる", href: `${readme.ja}候補を比べる` }],
    shotAlt: "2 つの候補を比べている画面。判定と検証コマンドの下に、候補ごとの時間、トークン、費用、変更、チェックの結果が並んでいる",
  },
  workflows: {
    icon: "workflow",
    name: "ワークフローと委任",
    short: "ほかのプロファイルに任せる。1 件でも、数十件でも",
    title: "ほかのエージェントに任せる。1 件でも、数十件でも。",
    lead: "エージェントは `delegate` で別のプロファイルに 1 件の作業を任せられます。大きな作業では、短いプログラムを書いて多数のセッションをワークフローとして動かします。Ultra ワークフローなら、オーケストレーターが計画から受け持ちます。起動したセッションは、どれも普通の Plyfold のセッションです。",
    points: [
      { title: "1 件を任せる", body: "`delegate` と `list_profiles` のツールで、別のプロファイルや別のエージェントに作業を任せられます（Claude Code から Codex へ、など）。任された作業は専用の worktree で動いて、頼んだセッションの下に表示されます。既定でできるのはファイルの編集までです。テストやビルドにはフルアクセスが必要で、始める前に原則として確認が出ます。" },
      { title: "手順が決まっているならワークフロー", body: "1 つの会話に収まらない作業では、エージェントがスクリプトを書きます。Plyfold はそれを、ファイル、ネットワーク、プロセスに触れられない隔離環境で動かします。外とやり取りする手段は `plyfold` の API だけです。" },
      { title: "目標だけ決まっているなら Ultra ワークフロー", body: "手順を前もって書けない作業では、目標と上限を渡します。オーケストレーターのセッションが依存関係つきの計画を立てて、タスクごとにセッションを起動します。結果は、宣言済みのコマンドで確かめてから報告します。" },
      { title: "計画がひと目でわかる", body: "Ultra ワークフローは専用のタブで開きます。タスクは実行できる順に並んでいて、何を待っているかが線でわかります。質問、目標、結果はその上に出ます。目標にはファイルや画像を添付できて、終わったあとも続きを頼めます。" },
      { title: "検査してから、許可を求める", body: "Plyfold はスクリプトを見せる前に、モックで動かして確かめます。構文エラーや存在しないプロファイルがあれば、エージェントに差し戻します。許可と拒否のボタンは Plyfold 自身のものなので、エージェントの自動承認では始まりません。自分で始めた Ultra ワークフローは、決めた上限の中ですぐに動きます。" },
      { title: "上限は Plyfold が守らせる", body: "セッションのサンドボックスは、読み取り専用、worktree への書き込み、フルアクセスから選べます。この 3 つでは、編集ツールで変えられるのは各セッションの worktree の中だけです。この制限を外す「無制限」は、利用者だけが警告を確かめたうえで選べます。使えるプロファイルとコマンドを絞ったり、トークンとセッション数に上限を付けたりもできます。" },
      { title: "引き継げるセッション", body: "作業には、どのプロファイルもエージェントも使えます。ワークフローが起動したセッションでも、開く、読む、止める、差分を見る、マージするなど、いつもの操作ができます。" },
    ],
    sources: [
      { label: "docs/workflows.md（英語）", href: docs.workflows },
      { label: "Changelog: 0.27.0、0.28.0、0.33.0（英語）", href: docs.changelog },
    ],
  },
  sessions: {
    icon: "panels",
    name: "セッションと入力欄",
    short: "ペインの分割、サイドチャット、タスクのキュー",
    title: "たくさんのセッションを、全部見えるところに。",
    lead: "セッションはリポジトリごとにまとまっていて、それぞれの状態もわかります。ペインは自由に分割できます。入力欄では、エージェントのモデルやモードを切り替えたり、スラッシュコマンドを使ったりできます。",
    points: [
      { title: "GitHub から始める", body: "Issue、プルリクエスト、ブランチを一覧から選ぶか、リンクを貼り付けて始められます。リポジトリは Plyfold がクローンします。手元にあれば、それを使います。Issue の本文は入力欄に入るので、読んでから送れます。自分のリポジトリの一覧を出すには、GitHub CLI のログインが必要です。" },
      { title: "状態がひと目でわかる", body: "サイドバーではセッションがリポジトリごとにまとまっていて、それぞれの状態（作業中、許可待ち、無応答、待機中、停止、エラー）が表示されます。" },
      { title: "ペインを自由に分割", body: "⌘\\ で右に、⌘⇧\\ で下に分割できます。セッションやペインの並べ替えも、サイズの変更も、ドラッグでできます。" },
      { title: "ビューのタブ", body: "ペインの並びをビューとして分けて、タイトルバーのタブで切り替えられます。タブはドラッグで並べ替えもできます。空のビューは、「＋」か ⌘⇧N で作れます。⌃⌘1〜⌃⌘9 を押すと、その番号の位置にあるビューに移ります。" },
      { title: "ターンの中身がすべて見える", body: "会話にはメッセージ、思考、ツールの呼び出し、インラインの差分、エージェントの計画、動いているサブエージェントが表示されます。" },
      { title: "メッセージに返信", body: "メッセージの一部を選んで「返信」を押すと、その部分を引用して返信できます。メッセージ全体への返信もできます。引用は返信と一緒にエージェントに届きます。あとで引用を押すと、元の場所に戻れます。" },
      { title: "サイドチャット", body: "⌘J でセッションの読み取り専用のフォークを横に開いて質問できます。元のセッションは作業を続けます。" },
      { title: "対応待ち", body: "許可の確認、質問、許可を待つワークフロー、エラー、失敗したチェックを、全セッションから 1 か所（⌘⇧I）に集めます。ほとんどは、その場で対応できます。" },
      { title: "巻き戻しと分岐", body: "メッセージの直前、または返答の直後から、新しいセッションで続けられます。worktree のファイルも、その時点の状態に戻せます。元のセッションはそのまま残ります。" },
      { title: "コンテキストのリセット", body: "`/clear` で、フォルダーもブランチもモデルもそのままに、同じセッションで会話を新しく始められます。`/handoff` なら、先にエージェントが引き継ぎのメモを書きます。メモは手直しできて、次のメッセージと一緒に送られます。それまでの会話も残ります。" },
      { title: "引き継ぎとレビュー", body: "セッションを別のプロファイルに引き継いだり、ターンごとの差分を別のエージェントにレビューさせたりできます。" },
      { title: "キュー、休止、再開", body: "タスクのキューで、決めた数ずつセッションを動かせます。使っていないセッションは、一時停止してメモリを空けておけます。再開はいつでもできます。セッションを開き直すと、前に並べていたペインも元に戻ります。" },
      { title: "入力欄", body: "モデル、effort、モードを切り替えられます（⇧⇥ でモードを順に切り替え）。エージェントが報告する場合は、コンテキストの使用量、トークン、tok/s、費用も出ます。" },
      { title: "ファイル、コマンド、添付", body: "`@` でファイルの指定、`/` でエージェントのスラッシュコマンドの補完ができます。画像やファイルは ⌘U、貼り付け、ドロップで添付できます。ターンの途中に打ったメッセージは、そのターンが終わってから送られます。" },
    ],
    sources: [
      { label: "README: セッションとペイン", href: `${readme.ja}セッションとペイン` },
      { label: "README: 入力欄", href: `${readme.ja}入力欄` },
    ],
    shotAlt: "テストを実行中のセッションの横にサイドチャットを開いて、元の会話についての質問に答えている画面",
  },
  remote: {
    icon: "smartphone",
    name: "Plyfold Remote",
    short: "スマホや別のパソコンからセッションを操作する",
    title: "席を立っても、スマホで続きを。",
    lead: "スマホのブラウザで Plyfold を開いて、エージェントの作業を見たり、確認に答えたり、次のメッセージを送ったりできます。ページを配信するのは自分のパソコンで、つながるのは自分の Tailscale ネットワークの中だけです。Plyfold のアカウントは不要で、開発元のサーバーも使いません。いまはベータ版です。",
    points: [
      { title: "その場で答える", body: "許可の確認、質問、許可を待つワークフローが、パソコンと同じように「対応待ち」に並びます。パソコンとスマホの両方で答えたときは、先の回答が有効です。" },
      { title: "会話も差分も読める", body: "写真を含む会話、変更されたファイルと差分、ワークフローの進み具合を見られます。" },
      { title: "次のメッセージを送る", body: "作業したことのあるフォルダーで、セッションを始められます。メッセージと写真の送信、`@` やスラッシュコマンドの入力、モード・モデル・effort の切り替え、エージェントの停止もできます。差分の行にコメントを付けて、まとめて送ることもできます。" },
      { title: "暗号化された通知", body: "通知は、パソコンからスマホのブラウザが使うプッシュサービスへ直接送ります。内容はそのスマホ向けに暗号化されています。パソコンの操作中は届きません。" },
      { title: "最初はオフ、登録しても読み取り専用", body: "左端のアイコンから「Plyfold Remote」を開いてオンにすると、`tailscale serve` の設定は Plyfold が自動で行います。スマホは 6 桁のコードで登録して、パソコン側で承認します。最初は読み取り専用で、端末ごとに「読み書き」か「フルアクセス」に変えられます。コミット、push、PR の作成、マージができるのは、フルアクセスだけです。登録の解除も、オフに戻すのも、いつでもできます。" },
      { title: "1 台のスマホで、複数のパソコン", body: "ほかのパソコンは、スマホの設定から足せます。ホーム画面のアイコンは 1 つのままで、対応待ちも 1 つの一覧にまとまります。スマホは各パソコンに直接つながるので、1 台がスリープしていても、ほかのパソコンは使えます。" },
      { title: "パソコン同士もつながる", body: "自分のパソコンを 2 台つなぐと、互いのセッションがサイドバーに並びます。ファイル、Git、ターミナルも使えます。`@` で相手のパソコンを指定すれば、エージェントがそこに作業を任せます。つないだパソコンは互いにすべて操作できるので、自分だけが使うものに限ってください。" },
      { title: "画面のないマシンでも", body: "自分の Linux マシン（x64 か ARM64）に Plyfold Server を入れると、スマホやつないだパソコンから、そこでセッションを動かせます。デスクトップ環境は要りません。マシンと一緒に起動させることもできます。" },
    ],
    sources: [
      { label: "docs/remote.md", href: docs.remote },
      { label: "docs/server.md", href: docs.server },
    ],
  },
  "git-and-diffs": {
    icon: "gitBranch",
    name: "Git と差分",
    short: "行へのコメント、コミット、マージ、プルリクエスト",
    title: "エージェントが作業した場所で、変更を確かめる。",
    lead: "コーディングのセッションは、それぞれ専用の git worktree で動きます。git の差分を読んで、コメントを付けて、マージするまで、すべて Plyfold の中で進められます。",
    points: [
      { title: "差分のペイン", body: "⌘⇧D で、変更を統合表示か左右表示で開けます。未コミットの変更か、選んだブランチに対するコミット済みの変更を見られます。" },
      { title: "コメントを 1 回のレビューに", body: "行の範囲を選んで、コメントを付けられます。たまったコメントは、まとめて 1 回のレビュー依頼としてエージェントに送れます。" },
      { title: "次にすることを 1 つ", body: "Git のペインは、次の一手を 1 つだけ示します。コミット、push と PR の作成、同期、競合の解決、失敗したチェックの修正、マージ後の片付けです。することがないときは、その理由を示します。" },
      { title: "コミットからプルリクエストまで", body: "コミット欄はいつも一番上にあります。メッセージはセッションのエージェントに書かせることもできます。`gh` を使った push と PR の作成は 1 回の操作で済みます。開始ブランチにマージすることもできます。" },
      { title: "困ったらエージェントに戻す", body: "競合の解決や、失敗したチェックの修正をエージェントに任せられます。失敗のログやレビューのコメントは、選んでメッセージ欄に入れられます。送る前に読んで、書き直せます。" },
      { title: "準備の手順はリポジトリに", body: "`.plyfold.yaml` にセットアップのコマンド、開始ブランチ、既定のチェックを書きます。コピーする未追跡ファイルは `.worktreeinclude` に並べます。セットアップのコマンドは、許可するまで動きません。" },
      { title: "ほかのアプリで開く", body: "worktree を Zed、Cursor、VS Code、ファイルマネージャーで開けます。" },
    ],
    sources: [
      { label: "README: Git と差分", href: `${readme.ja}git-と差分` },
      { label: "docs/pull-requests.md", href: docs.pullRequests },
    ],
  },
  "profiles-and-keys": {
    icon: "key",
    name: "プロファイルとキー",
    short: "CLI ごとに複数のログイン。キーは OS に保存",
    title: "1 つの CLI に、複数のキーとログインを。混ざらずに。",
    lead: "プロファイルは、エージェントと認証情報、必要なら専用の設定ディレクトリの組み合わせです。同じ CLI に仕事用のキー、個人のサブスクリプション、カスタムのエンドポイントを持たせて、セッションごとに選べます。",
    points: [
      { title: "3 種類の認証", body: "CLI 自身のログイン、キーを使う公式 API、カスタムプロバイダー（ベース URL とキー）から選べます。" },
      { title: "混ざらない", body: "専用の設定ディレクトリを使うプロファイルでは、ログインと履歴が、いつもの CLI の設定とは別に保存されます。シェルに設定したキーが混ざることもありません。" },
      { title: "キーは OS に保存", body: "API キーは macOS のキーチェーン、Windows の資格情報マネージャー、Linux の Secret Service に保存します。エージェントには、起動時に環境変数でだけ渡します。画面に出すのは末尾 4 文字だけです。" },
      { title: "接続テスト", body: "接続テストでは、設定したモデルとエージェントが報告するモデルを比べます。最初の文字が出るまでの時間も確かめられます。" },
      { title: "使用量の上限", body: "サブスクリプションの使用量の上限をステータスバーに表示します。API キーのプロファイルは、上限に達したときに別のキーへ切り替えられます。上限が解除されると、Plyfold が指示を送り直します。" },
      { title: "MCP サーバー", body: "MCP サーバーは全プロファイルで共有することも、プロファイルごとに設定することもできます。指定できるのは、ローカルのコマンドか、HTTP や SSE のアドレスです。トークンやヘッダーは OS の資格情報ストアに保存します。" },
    ],
    sources: [
      { label: "README: プロファイルとキー", href: `${readme.ja}プロファイルとキー` },
      { label: "docs/agents.md（英語）", href: docs.agents },
    ],
  },
  "built-in-tools": {
    icon: "terminal",
    name: "内蔵のツール",
    short: "ブラウザ、ターミナル、ファイルの閲覧と編集",
    title: "ブラウザもターミナルもファイルも、セッションのすぐ横に。",
    lead: "エージェントが起動した dev サーバー、セッションのフォルダーで開くターミナル、エージェントが書いたファイルを、会話の隣のペインで開けます。",
    points: [
      { title: "ブラウザのペイン", body: "エージェントが起動した dev サーバーや任意のサイトを開けます。ネイティブの WebView なので、埋め込みを禁止しているサイトも表示できて、ログインも保たれます。" },
      { title: "ターミナル", body: "セッションのフォルダーでターミナルを開けます。" },
      { title: "ファイルエクスプローラー", body: "セッションの作業フォルダー全体を見渡せます。変更のあるファイルには印が付きます。名前や内容で検索できるほか、⌘P ですぐに開けます。PDF、SVG、動画、音声、CSV も表示できます。" },
      { title: "行を選んで頼む", body: "ファイルの行を選んで、説明、レビュー、修正をセッションのエージェントに頼めます。複数のファイルへの依頼も、1 通にまとめて送れます。" },
      { title: "Markdown エディター", body: "スラッシュコマンドとブロックの並べ替えを使って、Markdown を編集できます。エージェントが同じファイルを変えたときは、両方の変更を行単位で統合します。重なった場合は、どちらを残すか選べます。" },
      { title: "検索と通知", body: "⌘K でセッション、比較、最近開いたファイルを検索できます。ターンの終了や許可の確認は通知でお知らせします。" },
      { title: "ショートカットと更新", body: "キーボードショートカットを変えられます。アプリ自体の更新も、アプリの中でできます。" },
      { title: "イベントログ", body: "ACP のメッセージは、秘密の値を伏せたうえで、すべてイベントログに記録します。" },
    ],
    sources: [{ label: "README: 内蔵のツール", href: `${readme.ja}内蔵のツール` }],
  },
  "open-artifact": {
    icon: "presentation",
    name: "Open Artifact",
    short: "スライドとホワイトボードをペインで",
    title: "スライドもボードも、会話の隣で。",
    lead: "Plyfold は Open Artifact を内蔵しています。stdio の MCP に対応したエージェントにスライドやホワイトボードを作らせて、会話の隣で見たり編集したりできます。",
    points: [
      { title: "セッションの中で頼む", body: "作業中のセッションでそのまま頼めます。エージェントがその場で作ります。" },
      { title: "一覧と編集", body: "アーティファクトは、それを作ったセッションの隣のペインで開けます。" },
      { title: "worktree とは別に", body: "アーティファクトは worktree とは別に、セッションごとに保存されます。コードの変更とは混ざりません。" },
    ],
    sources: [
      { label: "README: 内蔵のツール", href: `${readme.ja}内蔵のツール` },
      { label: "openartifact.net", href: "https://openartifact.net/" },
    ],
    shotAlt: "セッションの横のペインでスライドのアーティファクトを開いている画面",
  },
  plugins: {
    icon: "puzzle",
    name: "プラグイン",
    short: "コマンド、プロバイダー、フック、issue の一覧",
    title: "チームに要るものを足す。動くのはサンドボックスの中だけ。",
    lead: "プラグインは `plugin.json` を置いたフォルダーです。スラッシュコマンド、API プロバイダー、フック、作業の起点にする issue の一覧を足せます。Plyfold はプラグインのネイティブコードを動かしません。プラグインに何ができるかは、インストールの前に表示されます。",
    points: [
      { title: "スラッシュコマンド", body: "コマンドは、`{{args}}`、`{{cwd}}`、`{{branch}}`、`{{profile}}` を埋め込めるプロンプトのテンプレートです。Plyfold は展開した文面を普通のメッセージとして送るだけで、コマンドの中身は実行しません。" },
      { title: "プロバイダー", body: "Claude Code、Codex、OpenCode がベース URL とキーで使う API サービスを足せます。カスタムプロバイダーのプロファイルでこれを選ぶと、そのサービスのモデルが候補に出て、使用量も表示されます。" },
      { title: "変換", body: "プロバイダーの応答を加工して、モデルの一覧や使用量に整える小さな関数です。JSON Pointer だけでは読み取れない応答に使います。" },
      { title: "レポート", body: "テストや lint などのチェックの出力から、成功、失敗、スキップの件数と、失敗したテストを読み取ります。読み取った結果は、比較の画面でコマンドの横に表示されます。" },
      { title: "フック", body: "フックが動くのは、ターンの終了、セッションの作成、マージの直前、比較の終了、プルリクエストの作成、エージェントの許可待ち、Git のペインがブランチの状態を読むときです。マージの直前に動くフックは、理由を添えてマージを止められます。" },
      { title: "外部連携", body: "フックが通信できる相手は、プラグインが宣言したホストだけです。通信は HTTPS に限られます。キーは「プラグイン」の画面で入力すると、Plyfold が OS の資格情報ストア（macOS のキーチェーン、Windows の資格情報マネージャー、Linux の Secret Service）に保存します。リクエストではキーを `{{secret:name}}` と書くので、スクリプトがキーを読むことはありません。" },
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
    lead: "在新建会话界面中选择“并行比较”，再选择 2 到 4 个配置文件。每个配置文件会在自己的 worktree 中收到相同的指令，并排打开。用同样的方式检验每个候选，再合并你选中的那个。",
    points: [
      { title: "相同指令，独立 worktree", body: "每个候选都在自己的分支上工作，并有各自的仓库初始化和端口，更改不会混在一起。" },
      { title: "并排比较数据", body: "查看每个候选的耗时、令牌、费用和更改，以及候选之间共同点与差异的摘要。" },
      { title: "在每个 worktree 中验证", body: "在每个 worktree 中运行验证命令（测试、类型检查、构建）。结果与候选的版本绑定保存，候选发生变化后会标记为过期。" },
      { title: "另一个智能体的意见", body: "请另一个智能体给出判定：它读取每个候选的差异、耗时、令牌和费用，并选出一个。也可以逐个审查候选，把发现作为修改请求发回。" },
      { title: "组合各自的长处", body: "按 hunk 挑选更改，汇集成一个新的候选。Plyfold 会先在一次性副本上试用你的选择，标出可应用和有冲突的部分。原来的候选保持不变。" },
      { title: "合并或创建 PR，并保留记录", body: "合并你选中的候选，或创建拉取请求，标题和描述会根据比较内容起草。过去的比较可以按仓库、配置文件和结果浏览，也可以记下选择的理由。" },
    ],
    sources: [{ label: "README：比较候选", href: `${readme["zh-CN"]}比较候选` }],
    shotAlt: "比较两个候选的界面：判定和验证命令下方，列出每个候选的耗时、令牌、费用、更改和检查结果",
  },
  workflows: {
    icon: "workflow",
    name: "工作流与委派",
    short: "把工作交给其他配置文件，一个或许多个",
    title: "把工作交给其他智能体，一个任务或几十个。",
    lead: "智能体可以用 `delegate` 把一个任务交给另一个配置文件；面对更大的工作，它可以写一段简短的程序，以工作流的形式运行许多会话。使用 Ultra 工作流时，则由编排智能体自己制定计划。它们启动的每个会话都是普通的 Plyfold 会话。",
    points: [
      { title: "委派一个任务", body: "通过 `delegate` 和 `list_profiles` 工具，智能体可以把任务交给另一个配置文件，甚至另一个智能体（例如从 Claude Code 交给 Codex）。任务在自己的 worktree 中运行，显示在发起的会话下方。默认只能编辑文件，不能运行命令；测试和构建需要完全访问，Plyfold 原则上会先询问你。" },
      { title: "步骤明确时用工作流", body: "对于一次对话容纳不下的工作，智能体会写一个脚本。Plyfold 在隔离的运行时中执行它，无法访问文件系统、网络或进程；它与外部交互的唯一途径是 `plyfold` API。" },
      { title: "只有目标时用 Ultra 工作流", body: "无法事先写明步骤时，给出目标和限制即可。编排会话会制定带依赖关系的计划，为每个任务启动会话，用你声明的命令检查，最后汇报结果。" },
      { title: "把计划画成图", body: "Ultra 工作流有自己的标签页。任务按可执行的顺序排列，用连线表示各自在等待什么；给你的提问、目标和结果显示在上方。目标可以附加文件和图片，结束后还可以继续。" },
      { title: "先检查，再请你允许", body: "在给你看之前，Plyfold 会用替身试运行脚本，语法错误或不存在的配置文件会退回给智能体。允许和拒绝按钮属于 Plyfold 自身，因此智能体的自动批准无法启动它。你自己启动的 Ultra 工作流会在你设定的限制内立即运行。" },
      { title: "由 Plyfold 执行的限制", body: "可以选择会话的沙盒：只读、工作区写入或完全访问。在这三级中，编辑工具都只能更改各会话 worktree 中的文件。第四级“无限制”会取消这一限制，只有你自己在看过警告后才能选择。可用的配置文件、命令、Token 和会话数量也都可以设限。" },
      { title: "可以接手的会话", body: "任意配置文件和智能体都可以承担工作。工作流启动的会话可以像平常一样打开、阅读、停止、查看差异并合并。" },
    ],
    sources: [
      { label: "docs/workflows.md（英文）", href: docs.workflows },
      { label: "Changelog：0.27.0、0.28.0 与 0.33.0（英文）", href: docs.changelog },
    ],
  },
  sessions: {
    icon: "panels",
    name: "会话与输入框",
    short: "拆分窗格、侧边对话、任务队列",
    title: "同时运行许多会话，每一个都看得见。",
    lead: "会话按仓库分组并显示状态，在可任意拆分的窗格中打开。输入框提供智能体的模型、模式和斜杠命令。",
    points: [
      { title: "从 GitHub 开始", body: "从列表中选择 issue、拉取请求或分支，或者粘贴链接。Plyfold 会克隆仓库，本机已有时则直接使用。issue 的内容会放入输入框，你可以先读一遍再发送。列出自己的仓库需要先登录 GitHub CLI。" },
      { title: "状态一目了然", body: "侧边栏按仓库对会话分组，并显示状态（运行中、等待授权、无响应、空闲、已停止、错误）。" },
      { title: "任意拆分窗格", body: "⌘\\ 向右拆分，⌘⇧\\ 向下拆分。拖动会话和窗格即可重新排列，拖动边界可调整大小。" },
      { title: "视图标签页", body: "一组窗格的排列就是一个视图，在标题栏中有自己的标签页。拖动标签页可以调整顺序，用 + 或 ⌘⇧N 打开空视图，用 ⌃⌘1 到 ⌃⌘9 按位置切换。" },
      { title: "完整的一轮", body: "对话中显示消息、思考过程、工具调用、内联差异、智能体的计划以及正在运行的子智能体。" },
      { title: "回复消息", body: "选中消息的一部分（你的或智能体的）并点“回复”，也可以回复整条消息。引用会随你写的内容一起发给智能体，之后点引用就能回到原处。" },
      { title: "侧边对话", body: "⌘J 在旁边打开会话的只读分叉，用来提问，原会话继续工作。" },
      { title: "待处理", body: "把所有会话中等待你处理的事项集中到一处（⌘⇧I）：权限请求、问题、等待允许的工作流、错误和失败的检查。大多数可以当场回应。" },
      { title: "回退与分叉", body: "可以从某条消息之前，或某条回复之后，用新会话继续，worktree 中的文件也可恢复到当时的状态。原会话保持不变。" },
      { title: "重置上下文", body: "`/clear` 在同一会话中重新开始对话，文件夹、分支、模型和模式都不变。使用 `/handoff` 时，智能体会先写一份交接说明。你可以修改它，它会随下一条消息一起发送。之前的对话仍会保留。" },
      { title: "交接与审查", body: "可以把会话交接给另一个配置文件，或让另一个智能体审查每一轮的差异。" },
      { title: "排队、休眠与重新打开", body: "任务队列按设定的数量运行会话。空闲的会话可以暂停以释放内存，之后再恢复。打开会话时，之前围绕它排列的窗格也会一并恢复。" },
      { title: "输入框", body: "切换 model、effort 和 mode（⇧⇥ 依次切换 mode）。智能体提供相关数据时，还会显示上下文用量、令牌、tok/s 和费用。" },
      { title: "文件、命令与附件", body: "输入 `@` 引用文件，输入 `/` 补全智能体的斜杠命令。可以通过 ⌘U、粘贴或拖放附加图片和文件。一轮进行中输入的消息会在本轮结束后发送。" },
    ],
    sources: [
      { label: "README：会话与窗格", href: `${readme["zh-CN"]}会话与窗格` },
      { label: "README：输入框", href: `${readme["zh-CN"]}输入框` },
    ],
    shotAlt: "正在运行测试的会话旁边打开了侧边对话，回答关于主对话的问题",
  },
  remote: {
    icon: "smartphone",
    name: "Plyfold Remote",
    short: "用手机或另一台电脑操作会话",
    title: "离开座位，用手机接着来。",
    lead: "在手机浏览器中打开 Plyfold，查看智能体在做什么，回答它的提问，发送下一条消息。页面由你自己的电脑提供，只在你自己的 Tailscale 网络内连接。无需账号，也不经过 Plyfold 开发者的服务器。目前为测试版。",
    points: [
      { title: "随手回答", body: "授权请求、提问和等待允许的工作流，都和电脑上一样列在“待处理”中。两边都回答时，以先回答的为准。" },
      { title: "对话和差异都能看", body: "查看包含照片的对话、更改的文件和差异，以及工作流的进度。" },
      { title: "发送下一条消息", body: "在曾经工作过的文件夹中新建会话。发送消息和照片，使用 `@` 和斜杠命令，切换模式、模型和 effort，或停止智能体。还可以在差异的行上添加评论，再一起发送。" },
      { title: "加密通知", body: "通知由你的电脑直接发送到手机浏览器厂商的推送服务，内容为你的手机加密。使用电脑期间不会发送。" },
      { title: "默认关闭，配对后为只读", body: "通过左侧边缘的图标打开“Plyfold Remote”并开启后，Plyfold 会自动完成 Tailscale 的共享设置。手机用 6 位代码配对，并在电脑上批准。起初为只读，可以为每台设备改为“读写”或“完全访问”。只有完全访问才能提交、推送、创建 PR 和合并。可以随时取消配对或关闭远程。" },
      { title: "一部手机，多台电脑", body: "在手机的设置中添加其他电脑，主屏幕上仍然只有一个图标。待处理的请求汇总在一个列表中。手机直接连接每台电脑，因此一台休眠时，其他电脑仍可使用。" },
      { title: "电脑之间也能连接", body: "连接你自己的两台电脑后，彼此的会话会出现在对方的侧边栏中，也可以使用文件、Git 和终端。用 `@` 指定已连接的电脑，智能体就会把工作交给它。已连接的电脑可以互相执行任何操作，请只连接你自己专用的电脑。" },
      { title: "没有屏幕也能运行", body: "在自己的 Linux 机器（x64 或 ARM64）上安装 Plyfold Server，就可以用手机或已连接的电脑在那里运行会话。不需要桌面环境，也可以随机器一起启动。" },
    ],
    sources: [
      { label: "docs/remote.md", href: docs.remote },
      { label: "docs/server.md", href: docs.server },
    ],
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
      { title: "只给出一个下一步", body: "Git 窗格每次只提示一个步骤：提交、推送并创建 PR、同步、解决冲突、修复失败的检查，或在合并后清理。没有可做的事时，会说明原因。" },
      { title: "从提交到拉取请求", body: "提交框始终位于顶部，提交信息也可以让会话的智能体撰写。用 `gh` 一步完成推送并创建 PR，或合并到起始分支。" },
      { title: "把麻烦交还给智能体", body: "可以让智能体解决冲突或修复失败的检查。也可以选择失败的日志和审查评论，放入消息框。发送之前可以阅读和修改。" },
      { title: "准备步骤保存在仓库中", body: "`.plyfold.yaml` 声明初始化命令、起始分支和默认检查；`.worktreeinclude` 列出要复制的未跟踪文件。初始化命令只有在你允许后才会运行。" },
      { title: "在其他应用中打开", body: "可以在 Zed、Cursor、VS Code 或文件管理器中打开 worktree。" },
    ],
    sources: [
      { label: "README：Git 与差异", href: `${readme["zh-CN"]}git-与差异` },
      { label: "docs/pull-requests.md", href: docs.pullRequests },
    ],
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
      { title: "用量上限", body: "状态栏显示订阅的用量上限。使用 API 密钥的配置文件达到上限时可以切换到另一个密钥，上限解除后会重新发送指令。" },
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
    short: "浏览器、终端、文件浏览与编辑",
    title: "浏览器、终端和文件，就在会话旁边。",
    lead: "在对话旁边的窗格中打开智能体启动的开发服务器、会话文件夹中的终端，或它写下的文件。",
    points: [
      { title: "浏览器窗格", body: "打开智能体启动的开发服务器或任意网站。它使用原生 WebView，因此禁止嵌入的网站也能显示，登录状态也会保留。" },
      { title: "终端", body: "在会话的文件夹中打开终端。" },
      { title: "文件浏览器", body: "浏览会话的整个工作文件夹，有更改的文件会带标记。可以按名称或内容搜索，也可以用 ⌘P 快速打开。PDF、SVG、视频、音频和 CSV 也能显示。" },
      { title: "选中几行来提问", body: "在文件中选中若干行，让会话的智能体解释、审查或修复。来自多个文件的请求可以合成一条消息发送。" },
      { title: "Markdown 编辑器", body: "用斜杠命令和可移动的块编辑 Markdown。如果智能体更改了同一个文件，双方的更改会逐行合并；有重叠时由你选择。" },
      { title: "搜索与通知", body: "⌘K 搜索会话、比较和最近打开的文件；轮次结束或有授权请求时会发出通知。" },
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
    lead: "Plyfold 内置 Open Artifact。让支持 stdio MCP 的智能体制作幻灯片或白板，然后在对话旁边浏览和编辑。",
    points: [
      { title: "在会话中提出", body: "直接在正在工作的会话中提出，智能体就在那里制作。" },
      { title: "浏览与编辑", body: "在制作它的会话旁边的浏览器窗格中打开该会话的制品。" },
      { title: "与 worktree 分开", body: "制品按会话保存，与 worktree 分开，不会与代码更改混在一起。" },
    ],
    sources: [
      { label: "README：内置工具", href: `${readme["zh-CN"]}内置工具` },
      { label: "openartifact.net", href: "https://openartifact.net/" },
    ],
    shotAlt: "在会话旁边打开的幻灯片制品",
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
      { title: "外部集成", body: "钩子只能通过 HTTPS 访问插件声明的主机。密钥在“插件”界面中输入，由 Plyfold 保存在系统的凭据存储中（macOS 钥匙串、Windows 凭据管理器或 Linux 的 Secret Service）；请求中以 `{{secret:name}}` 引用密钥，脚本永远读不到它。" },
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

export const featurePages: Record<Locale, Record<FeatureSlug, FeaturePage>> = { en, ja: jaSpacing(ja), "zh-CN": zhCN };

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
    { id: "opencode", name: "OpenCode", start: "`opencode acp`", signIn: "The CLI's own sign-in, or keys per profile", profiles: "A config directory of its own (`XDG_CONFIG_HOME`)", notes: ["Install `opencode` first and put it on your `PATH`"] },
    { id: "antigravity", name: "Antigravity", start: "Downloaded from the ACP Registry the first time a session needs it, and checked against the registry's SHA-256", signIn: "Sign in once in a terminal with `agy`; Plyfold reuses that login. Or a Gemini API key", profiles: "A config directory of its own (`GEMINI_HOME`), so each profile can sign in with its own Google account", notes: ["The first start needs the network", "It has no fork, so there is no side chat", "It replaces Gemini CLI as the built-in Google agent; Gemini CLI can still be added from the ACP Registry"] },
  ],
  more: {
    title: "Add more agents",
    body: "Add agents from the ACP Registry in Profiles → Add agents, or add any other ACP agent by its command under Custom.",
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
  lead: "Plyfold は独自のエージェントループを持ちません。各エージェントを stdio の ACP サーバーとして起動して、その動きを表示します。許可の確認への応答や git の作業も、Plyfold が受け持ちます。",
  labels: { start: "Plyfold からの起動方法", signIn: "ログイン", profiles: "プロファイルの分離", notes: "注意" },
  agents: [
    { id: "claude-code", name: "Claude Code", start: "ACP アダプター。初回に `npx` で取得します", signIn: "CLI 自身のログイン、API キー、カスタムプロバイダー", profiles: "専用の設定ディレクトリ（`CLAUDE_CONFIG_DIR`）", notes: ["使用量の上限を設定ディレクトリごとに確認できます"] },
    { id: "codex", name: "Codex", start: "ACP アダプター。初回に `npx` で取得します", signIn: "CLI 自身のログイン、API キー、カスタムプロバイダー", profiles: "専用の設定ディレクトリ（`CODEX_HOME`）", notes: ["使用量の上限を設定ディレクトリごとに確認できます"] },
    { id: "opencode", name: "OpenCode", start: "`opencode acp`", signIn: "CLI 自身のログイン、またはプロファイルごとのキー", profiles: "専用の設定ディレクトリ（`XDG_CONFIG_HOME`）", notes: ["先に `opencode` を入れて、`PATH` を通しておいてください"] },
    { id: "antigravity", name: "Antigravity", start: "初めてセッションで使うときに ACP Registry からダウンロードして、Registry の SHA-256 で確認します", signIn: "ターミナルで一度 `agy` でログインすれば、Plyfold がそれを使います。Gemini の API キーも使えます", profiles: "専用の設定ディレクトリ（`GEMINI_HOME`）。プロファイルごとに別の Google アカウントでログインできます", notes: ["初回の起動にはネットワークが必要です", "フォークに対応していないため、サイドチャットは使えません", "Google のエージェントとして Gemini CLI に代わって内蔵されました。Gemini CLI は ACP Registry から追加できます"] },
  ],
  more: {
    title: "エージェントを追加する",
    body: "「プロファイル → エージェントを追加」から、ACP Registry のエージェントを追加できます。Registry にない ACP エージェントも、起動コマンドを指定して追加できます。",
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
    { id: "opencode", name: "OpenCode", start: "`opencode acp`", signIn: "CLI 自身的登录，或按配置文件设置的密钥", profiles: "独立的配置目录（`XDG_CONFIG_HOME`）", notes: ["需先安装 `opencode` 并加入 `PATH`"] },
    { id: "antigravity", name: "Antigravity", start: "会话首次需要时从 ACP Registry 下载，并用 Registry 的 SHA-256 校验", signIn: "在终端中用 `agy` 登录一次，Plyfold 会沿用该登录。也可以使用 Gemini API 密钥", profiles: "独立的配置目录（`GEMINI_HOME`），每个配置文件可以用不同的 Google 账号登录", notes: ["首次启动需要联网", "不支持分叉，因此无法使用侧边对话", "它取代 Gemini CLI 成为内置的 Google 智能体；Gemini CLI 仍可从 ACP Registry 添加"] },
  ],
  more: {
    title: "添加更多智能体",
    body: "在配置文件 → 添加智能体中，可以从 ACP Registry 添加智能体。不在 Registry 中的 ACP 智能体，也可以通过启动命令添加。",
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

export const agentsPages: Record<Locale, AgentsPage> = { en: enAgents, ja: jaSpacing(jaAgents), "zh-CN": zhAgents };
