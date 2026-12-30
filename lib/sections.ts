// The deeper parts of the feature pages (flows, tables, extra screenshots) and the FAQ, in every
// locale. Facts come from Plyfold's README, CHANGELOG, docs/workflows.md, docs/agents.md and
// answers from the main Plyfold session. Screenshots are in assets/screens (see its README.md for
// how they were made). Don't add: numbers for the Stalled timeout, adapter versions, or how a
// child session's permission mode is chosen. Plugin numbers come only from the Reference of
// docs/plugin-guide.md. Text in `backticks` renders as inline code.

import { jaSpacing } from "./jaSpacing.ts";
import type { Locale } from "./i18n.ts";
import type { FeatureSlug } from "./pages.ts";

export type ScreenFile =
  | "compare-candidates"
  | "side-chat"
  | "open-artifact"
  | "panes"
  | "composer"
  | "git-and-diffs"
  | "profiles"
  | "usage-limits"
  | "browser-pane";

export type DemoName = "combine" | "inbox" | "git" | "pairing" | "phones";

export type Shot = { file: ScreenFile; alt: string; caption?: string };

export type Section =
  | { kind: "steps"; title: string; items: { title: string; body: string }[] }
  | { kind: "list"; title: string; items: string[]; note?: string }
  | { kind: "table"; title: string; columns: string[]; rows: string[][]; note?: string; keys?: boolean; /** Short cells: every column fits on a phone */ fit?: boolean }
  | { kind: "shot"; shot: Shot }
  /** A piece of the app rebuilt in HTML (components/Demo.tsx). */
  | { kind: "demo"; demo: DemoName }
  | { kind: "callout"; body: string };

export type FeatureExtra = { hero?: Shot; sections: Section[] };

const alts: Record<Locale, Record<Exclude<ScreenFile, "compare-candidates" | "side-chat" | "open-artifact">, string>> = {
  en: {
    panes: "Four panes with working, waiting-for-permission, idle and stalled sessions, and their states in the sidebar",
    composer: "The composer close up: model and effort menu, mode, and context usage",
    "git-and-diffs": "A session beside the diff of all its changes, with one comment on a line of forecast.ts",
    profiles: "Profile settings: claude-work uses an API key shown by its last 4 characters, with the connection test result and usage",
    "usage-limits": "The status bar's usage limits opened: how much of a subscription's 5-hour and weekly windows is used",
    "browser-pane": "The browser pane next to a session, showing the worktree's dev server on localhost:3142",
  },
  ja: {
    panes: "4 つのペインに、作業中、許可待ち、待機中、無応答のセッションが並んでいて、サイドバーにそれぞれの状態が出ている画面",
    composer: "入力欄のアップ。モデルと effort のメニュー、モード、コンテキストの使用量",
    "git-and-diffs": "セッションの隣に全変更の差分を開いて、forecast.ts の 1 行にコメントを付けている画面",
    profiles: "プロファイルの設定画面。claude-work の API キーは末尾 4 文字だけ表示されていて、接続テストの結果と使用量も出ている",
    "usage-limits": "ステータスバーの使用量の上限を開いた画面。サブスクリプションの 5 時間と週の枠を、どれだけ使ったかが出ている",
    "browser-pane": "セッションの隣のブラウザのペインで、worktree の dev サーバー（localhost:3142）を開いている画面",
  },
  "zh-CN": {
    panes: "四个窗格中分别是运行中、等待授权、空闲和无响应的会话，侧边栏显示它们的状态",
    composer: "输入框特写：模型和 effort 菜单、模式以及上下文用量",
    "git-and-diffs": "会话旁边打开了全部更改的差异，并在 forecast.ts 的一行上添加了评论",
    profiles: "配置文件设置：claude-work 使用 API 密钥，只显示最后 4 个字符，并显示连接测试结果和用量",
    "usage-limits": "展开状态栏中的用量上限：订阅的 5 小时和每周额度已使用多少",
    "browser-pane": "会话旁边的浏览器窗格，显示 worktree 的开发服务器（localhost:3142）",
  },
};

function shot(locale: Locale, file: keyof (typeof alts)["en"], caption?: string): Shot {
  return { file, alt: alts[locale][file], caption };
}

const en: Partial<Record<FeatureSlug, FeatureExtra>> = {
  compare: {
    sections: [
      { kind: "demo", demo: "combine" },
      {
        kind: "steps",
        title: "How a comparison runs",
        items: [
          { title: "Start", body: "On the new session screen, choose the Parallel compare tab and pick 2 to 4 profiles. The same prompt runs in a worktree per candidate." },
          { title: "Run", body: "The candidates open side by side and work at the same time, each on a branch of its own." },
          { title: "Verify", body: "Run tests, a type check or a build in every worktree. Results are saved with the candidate's revision and marked stale when it changes." },
          { title: "Judge", body: "A reviewer agent reads each candidate's diff, time, tokens and cost and answers in a session of its own; the comparison marks the candidate it names. You can also review each candidate and send the findings back as a revision request." },
          { title: "Combine, merge or open a PR", body: "Gather hunks from two candidates in a new one, then merge the pick into its start branch or open a pull request from the comparison." },
        ],
      },
      {
        kind: "list",
        title: "What the history keeps",
        items: ["The candidate you adopted", "Its change counts", "Verification results and their output", "Why you adopted it (optional, editable later)"],
        note: "Filter past comparisons by repository, profile and verification outcome: all passed, some failed, or not verified.",
      },
      { kind: "callout", body: "A comparison runs the same prompt separately for each candidate. It does not split one run across several models." },
    ],
  },
  workflows: {
    sections: [
      {
        kind: "table",
        title: "Which one to use",
        columns: ["", "Delegate", "Workflow", "Ultra Workflow"],
        rows: [
          ["For", "One task", "Many tasks whose steps are known", "A goal whose steps are not known yet"],
          ["Who coordinates", "The agent that asks", "A script the agent writes, in an isolated runtime", "An orchestrator session that plans and checks"],
          ["Sessions", "One", "Up to 50 per run, 4 at once by default, 8 at most", "Up to 50 besides the orchestrator, 4 at once by default, 8 at most"],
          ["Before it starts", "No approval step, but as a rule Plyfold asks you before full access", "A card with the script and its limits", "Yours runs at once. One an agent asks for waits on a card with the goal and its limits"],
          ["Time", "—", "Up to 4 hours", "Up to 4 hours"],
          ["Result", "The child's answer returns to the parent", "The script's return value arrives as a message", "The orchestrator's summary arrives as a message"],
        ],
        note: "Limits from docs/workflows.md. They may change.",
      },
    ],
  },
  sessions: {
    hero: shot("en", "panes"),
    sections: [
      { kind: "demo", demo: "inbox" },
      {
        kind: "table",
        title: "Session states",
        columns: ["State", "Meaning"],
        rows: [
          ["Working", "The agent is in a turn"],
          ["Waiting for permission", "It stopped to ask before running a tool"],
          ["Stalled", "Nothing has arrived for a while in the middle of a turn. How long that is can be changed in Settings"],
          ["Idle", "The turn ended; it waits for your next message"],
          ["Stopped", "The agent's process has stopped. The session can be opened again"],
          ["Error", "The agent failed to start or to run"],
        ],
      },
      { kind: "shot", shot: { file: "side-chat", alt: "A session running tests with a side chat open beside it, answering a question about the main conversation", caption: "Side chat (⌘J): a read-only fork beside the session, while it keeps working." } },
      { kind: "shot", shot: shot("en", "composer", "The composer: model, effort and mode, with context usage.") },
      {
        kind: "table",
        title: "Keyboard shortcuts",
        keys: true,
        columns: ["Keys", "Action"],
        rows: [
          ["⌘N", "New session"],
          ["⌘⇧N", "New view"],
          ["⌘K", "Search"],
          ["⌘F", "Find in the page"],
          ["⌘,", "Settings"],
          ["⌘B", "Show or hide the sidebar"],
          ["⌘.", "Stop"],
          ["⌘U", "Attach files"],
          ["⌘\\  ⌘⇧\\", "Split right, split down"],
          ["⌘]  ⌘[", "Move focus between panes"],
          ["⌘=  ⌘-  ⌘0", "Zoom in, zoom out, reset"],
          ["⌘⇧D", "Diff"],
          ["⌘J", "Side chat"],
          ["⌘1–⌘9", "Switch tabs (a number past the last tab opens the last one)"],
          ["⌃⌘1–⌃⌘9", "Go to a view by its place in the title bar"],
          ["⌘W", "Close the tab"],
          ["⇧⇥", "Cycle modes"],
        ],
        note: "On Windows, ⌘ is Ctrl and ⌃⌘ is Ctrl+Shift. Shortcuts can be changed in Settings.",
      },
    ],
  },
  remote: {
    sections: [
      { kind: "demo", demo: "phones" },
      {
        kind: "steps",
        title: "From off to paired",
        items: [
          { title: "Get ready", body: "Plyfold runs on the computer, and the computer stays awake. Install Tailscale on both the computer and the phone, signed in with the same account, with MagicDNS and HTTPS certificates enabled." },
          { title: "Turn it on", body: "On the computer, open Plyfold Remote from the icons at the left edge and turn Remote on. Plyfold sets up `tailscale serve` by itself, then and at every start. The first time, Tailscale may ask you to allow it." },
          { title: "Open it on the phone", body: "Choose Add a device on the computer, scan the QR code with the phone and add the page to the Home Screen. Open Plyfold from the new icon. On iPhone and iPad, notifications only work from there." },
          { title: "Pair and approve", body: "Enter the 6 digits shown on the computer, then approve the phone there. A code works once, for 10 minutes." },
          { title: "Choose what it may do", body: "A phone starts as read-only. To send and answer from it, give that device Read and write. Full access also lets it commit, push, create pull requests and merge." },
        ],
      },
      { kind: "demo", demo: "pairing" },
      {
        kind: "steps",
        title: "Add another computer to the phone",
        items: [
          { title: "Get a code", body: "On the computer to add, turn Remote on in Plyfold Remote and choose Add a device. It shows a code. It needs Plyfold 0.31 or later, in the same tailnet." },
          { title: "Add it on the phone", body: "Open Settings → Add a computer on the phone, pick the computer or enter its address, and enter the code." },
          { title: "Approve the phone there", body: "Approve it on that computer. What the phone may do is set on each computer." },
        ],
      },
      {
        kind: "steps",
        title: "Link two computers",
        items: [
          { title: "Turn Remote on, on both", body: "Both need the same version of Plyfold, and the same tailnet." },
          { title: "Get a code on one", body: "In Plyfold Remote on the computer to add, choose Get a code." },
          { title: "Enter it on the other", body: "Choose Add a device → Computer, pick the first computer from the list and enter its 6 digits." },
          { title: "Approve once", body: "Approve the request on the computer that showed the code. That links both ways, and removing it on either one unlinks both." },
          { title: "Hand work over", body: "Type `@` and the computer's name in a coding session. The work runs in that computer's own copy of the repository, so your uncommitted and unpushed changes are not in it. Its branch stays there." },
        ],
      },
      {
        kind: "steps",
        title: "Run it on a machine without a screen",
        items: [
          { title: "Install the server", body: "On a Linux machine, run the server line from docs/server.md. It needs glibc 2.35 or newer, `git` and your agents, but no desktop and no root." },
          { title: "Start it with the machine", body: "Run `plyfold server install`. It starts again after a crash, too." },
          { title: "Pair in its terminal", body: "Run `plyfold server pair`, scan the QR code or enter the code, and approve the device there. Tailscale is needed here as well." },
          { title: "Offer your folders", body: "Run `plyfold server repo add` with a folder, and the phone can start sessions in it." },
        ],
      },
      {
        kind: "table",
        title: "What a phone can do",
        fit: true,
        columns: ["", "Read-only", "Read and write", "Full access"],
        rows: [
          ["Read conversations, photos, changes and workflow progress", "Yes", "Yes", "Yes"],
          ["Get notifications", "Yes", "Yes", "Yes"],
          ["Start sessions, send messages and photos", "No", "Yes", "Yes"],
          ["Comment on lines of a diff", "No", "Yes", "Yes"],
          ["Switch the mode, model and effort, or stop the agent", "No", "Yes", "Yes"],
          ["Answer permissions and questions", "No", "Yes", "Yes"],
          ["Allow a repository's setup commands, one time", "No", "Yes", "Yes"],
          ["Allow, refuse, answer and stop workflows", "No", "Yes", "Yes"],
          ["Commit, push, pull, create a pull request and merge", "No", "No", "Yes"],
        ],
        note: "A permission or workflow too long to show in full can only be refused from a phone. Allow it on the computer.",
      },
      { kind: "callout", body: "Read and write is as good as running commands on your computer, because the agent does what it is told. Full access also reaches the people you share the repository with, through a push or a merge. Allow them only for your own devices." },
      { kind: "list", title: "What stays on the computer", items: ["Terminals", "Editing files directly", "Settings, profiles and keys", "Installing plugins", "Deleting sessions for good"] },
    ],
  },
  "git-and-diffs": {
    hero: shot("en", "git-and-diffs"),
    sections: [
      {
        kind: "steps",
        title: "From worktree to merge",
        items: [
          { title: "A worktree", body: "Each coding session gets a git worktree. It starts from the branch you pick, the remote's default branch unless you change it." },
          { title: "A port of its own", body: "Each session gets a port for its dev server, passed as `PORT` and `PLYFOLD_PORT` to the agent and the setup script, so sessions side by side never fight over port 3000." },
          { title: "Review", body: "⌘⇧D opens the diff. Comment on line ranges and send the comments to the agent as one review request." },
          { title: "Commit or open a pull request", body: "From the Git pane: commit, push, pull, or open a pull request with `gh`. Plyfold notifies you when its checks end or a review comes in." },
          { title: "Merge", body: "Merge into the start branch, or discard. Your own checkout stays as it is until then." },
        ],
      },
      { kind: "demo", demo: "git" },
      { kind: "callout", body: "A folder that is not a git repository works too. The agent works in the folder itself, without comparisons or the Git pane." },
    ],
  },
  "profiles-and-keys": {
    hero: shot("en", "profiles"),
    sections: [
      {
        kind: "table",
        title: "Example profiles",
        columns: ["Profile", "Authentication", "How it is kept apart"],
        rows: [
          ["`claude-work`", "The official API with a key", "The key is in the OS credential store"],
          ["`claude-personal`", "The CLI's own sign-in (a subscription)", "A config directory of its own"],
          ["`team-gateway`", "A custom provider: a base URL plus a key", "Its own key, for a gateway your team runs"],
          ["`codex`", "The default profile", "Your usual CLI login, environment passed through"],
        ],
        note: "Key fallback only moves to profiles that use an API key or a custom provider. Profiles with a CLI sign-in or a subscription are never a fallback, since moving between subscriptions may break the provider's terms.",
      },
      { kind: "shot", shot: shot("en", "usage-limits", "Usage limits in the status bar: how much of a subscription's windows is used, and when they reset.") },
    ],
  },
  "built-in-tools": {
    hero: shot("en", "browser-pane"),
    sections: [],
  },  plugins: {
    sections: [
      {
        kind: "list",
        title: "What keeps a plugin in its place",
        items: [
          "Plyfold never runs native code from a plugin. Commands and providers are declarations only.",
          "Transforms, reports, hooks and sources are JavaScript in a QuickJS sandbox, with no files, timers or keys, and no network beyond the hosts the plugin declares.",
          "Permissions are declared in `plugin.json` and shown in plain words before you install. A call the plugin did not declare fails.",
          "A plugin kept in a repository's `.plyfold/plugins` loads only after you approve it, and any change to its files asks again.",
          "A plugin's hooks can be turned off on the Plugins screen.",
        ],
      },
      {
        kind: "steps",
        title: "Install a plugin",
        items: [
          { title: "A `.plyfold-plugin` file", body: "A plugin is shared as one file: a zip of the plugin folder." },
          { title: "Open it", body: "Choose Manual install on the Plugins screen, drop it on the window, or open it from Finder or Explorer." },
          { title: "Read what it may do", body: "Plyfold shows the name, the version, the commands, the hooks and permissions in plain words, and every host the plugin can reach. Nothing is added until you confirm." },
          { title: "Official plugins", body: "Official plugins, such as the OpenKodo provider, are released from their own repository, plyfold-plugins, apart from the app." },
        ],
      },
      {
        kind: "table",
        title: "Script limits",
        columns: ["", "Transform, report", "Hook", "Source"],
        rows: [
          ["Script size", "64 KB", "64 KB", "64 KB"],
          ["Compute at a time", "2 s", "2 s", "2 s"],
          ["Memory", "32 MB", "32 MB", "32 MB"],
          ["Whole run, waiting included", "—", "15 min", "30 s"],
          ["Input", "2 MB", "—", "—"],
          ["Output", "512 KB", "—", "100 items"],
        ],
        note: "From the reference in docs/plugin-guide.md. Everything on this page needs Plyfold 0.25 or later.",
      },
    ],
  },
};

const ja: Partial<Record<FeatureSlug, FeatureExtra>> = {
  compare: {
    sections: [
      { kind: "demo", demo: "combine" },
      {
        kind: "steps",
        title: "比較の流れ",
        items: [
          { title: "開始", body: "新しいセッションの画面の上のタブで「並列比較」を選んで、プロファイルを 2〜4 個指定します。同じ指示が候補ごとの worktree で走ります。" },
          { title: "実行", body: "候補は横に並んで開きます。それぞれ専用のブランチで同時に作業します。" },
          { title: "検証", body: "テスト、型チェック、ビルドを各 worktree で実行します。結果は候補のリビジョンと一緒に保存されるので、候補が変わると、もう一度実行が必要だと表示されます。" },
          { title: "判定", body: "判定役のエージェントが各候補の差分、時間、トークン、費用を読んで、自分のセッションで答えます。比較の画面では、判定役が挙げた候補に印が付きます。候補ごとのレビューを頼んで、指摘を修正依頼として送ることもできます。" },
          { title: "組み合わせ、マージ、PR", body: "2 つの候補からハンクを選んで、新しい候補にまとめられます。決まったら、開始ブランチにマージするか、比較の画面からプルリクエストを作成します。" },
        ],
      },
      {
        kind: "list",
        title: "履歴に残るもの",
        items: ["採用した候補", "変更の件数", "検証の結果と出力", "採用した理由（任意、あとから編集できる）"],
        note: "過去の比較は、リポジトリ、プロファイル、検証の結果（すべて成功、失敗あり、未検証）で絞り込めます。",
      },
      { kind: "callout", body: "比較は、1 つの作業を複数のモデルで分担するものではなく、同じ指示を候補ごとに別々に実行するものです。" },
    ],
  },
  workflows: {
    sections: [
      {
        kind: "table",
        title: "どれを使うか",
        columns: ["", "委任", "ワークフロー", "Ultra ワークフロー"],
        rows: [
          ["向いている作業", "1 件の作業", "手順が決まっている多数の作業", "目標はあるが、手順はまだ決まっていない作業"],
          ["進行役", "頼んだエージェント", "エージェントが書いたスクリプト（隔離された環境で動く）", "計画と確認を受け持つオーケストレーターのセッション"],
          ["セッション", "1 件", "1 回の実行で最大 50 件。同時に動くのは既定で 4 件、最大 8 件", "オーケストレーターを除いて最大 50 件。同時に動くのは既定で 4 件、最大 8 件"],
          ["開始前", "承認の手順はない。フルアクセスで始めるときは、原則として確認が出る", "スクリプトと上限をカードで見せる", "自分で始めたものは、すぐに動く。エージェントが頼んだものは、目標と上限をカードで見せて許可を待つ"],
          ["時間", "—", "最長 4 時間", "最長 4 時間"],
          ["結果", "頼んだ先の答えが、元のセッションに返る", "スクリプトの戻り値がメッセージで届く", "オーケストレーターのまとめがメッセージで届く"],
        ],
        note: "上限は docs/workflows.md に基づいています。今後変わることがあります。",
      },
    ],
  },
  sessions: {
    hero: shot("ja", "panes"),
    sections: [
      { kind: "demo", demo: "inbox" },
      {
        kind: "table",
        title: "セッションの状態",
        columns: ["状態", "意味"],
        rows: [
          ["作業中", "エージェントがターンを処理している"],
          ["許可待ち", "ツールを実行する前に、許可を求めて止まっている"],
          ["無応答", "ターンの途中で、エージェントからしばらく何も届いていない。この時間は設定で変えられる"],
          ["待機中", "ターンが終わって、次のメッセージを待っている"],
          ["停止", "エージェントのプロセスが止まっている。セッションは開き直せる"],
          ["エラー", "エージェントの起動か実行に失敗した"],
        ],
      },
      { kind: "shot", shot: { file: "side-chat", alt: "テストを実行中のセッションの横にサイドチャットを開いて、元の会話についての質問に答えている画面", caption: "サイドチャット（⌘J）。セッションの読み取り専用のフォークを横に開きます。元のセッションは作業を続けます。" } },
      { kind: "shot", shot: shot("ja", "composer", "入力欄。モデル、effort、モードと、コンテキストの使用量。") },
      {
        kind: "table",
        title: "キーボードショートカット",
        keys: true,
        columns: ["キー", "操作"],
        rows: [
          ["⌘N", "新しいセッション"],
          ["⌘⇧N", "新しいビュー"],
          ["⌘K", "検索"],
          ["⌘F", "ページ内を検索"],
          ["⌘,", "設定"],
          ["⌘B", "サイドバーの表示を切り替え"],
          ["⌘.", "停止"],
          ["⌘U", "ファイルを添付"],
          ["⌘\\  ⌘⇧\\", "右に分割、下に分割"],
          ["⌘]  ⌘[", "ペインのフォーカスを移動"],
          ["⌘=  ⌘-  ⌘0", "拡大、縮小、元に戻す"],
          ["⌘⇧D", "差分"],
          ["⌘J", "サイドチャット"],
          ["⌘1–⌘9", "タブを切り替え（タブの数を超える数字は最後のタブ）"],
          ["⌃⌘1–⌃⌘9", "タイトルバーで、その番号の位置にあるビューに移る"],
          ["⌘W", "タブを閉じる"],
          ["⇧⇥", "モードを順に切り替え"],
        ],
        note: "Windows では ⌘ の代わりに Ctrl、⌃⌘ の代わりに Ctrl+Shift を使います。ショートカットは設定で変えられます。",
      },
    ],
  },
  remote: {
    sections: [
      { kind: "demo", demo: "phones" },
      {
        kind: "steps",
        title: "準備から、操作できるまで",
        items: [
          { title: "準備する", body: "パソコンはスリープしないようにして、Plyfold を起動したままにしておきます。Tailscale をパソコンとスマホの両方に入れて、同じアカウントでログインします。Tailscale の設定で、MagicDNS と HTTPS 証明書も有効にしておきます。" },
          { title: "オンにする", body: "パソコンの左端のアイコンから「Plyfold Remote」を開いて、リモートをオンにします。`tailscale serve` の設定は Plyfold が自動で行います。次の起動からも、そのままつながります。初回だけ、Tailscale で許可を求められることがあります。" },
          { title: "スマホで開く", body: "パソコンで「端末を追加」を選ぶと、QR コードが出ます。スマホで読み取って、ページをホーム画面に追加したら、新しいアイコンから開きます。iPhone と iPad の通知は、ホーム画面から開いたときだけ使えます。" },
          { title: "登録して承認する", body: "パソコンに出ている 6 桁のコードをスマホに入力してから、パソコンで承認します。コードは 10 分間有効で、使えるのは 1 回だけです。" },
          { title: "できることを選ぶ", body: "最初は読み取り専用です。スマホから送信や返答をするには、パソコンでその端末を「読み書き」にします。「フルアクセス」にすると、コミット、push、PR の作成、マージもできます。" },
        ],
      },
      { kind: "demo", demo: "pairing" },
      {
        kind: "steps",
        title: "スマホにパソコンを追加する",
        items: [
          { title: "コードを発行する", body: "追加するパソコンで「Plyfold Remote」を開いて、リモートをオンにします。「端末を追加」を選ぶと、コードが出ます。Plyfold 0.31 以降と、同じ Tailscale ネットワークへの接続が必要です。" },
          { title: "スマホで追加する", body: "スマホの「設定」で「パソコンを追加」を押します。一覧から選ぶかアドレスを入れて、コードを入力します。" },
          { title: "そのパソコンで承認する", body: "追加したパソコンで、スマホを承認します。スマホに何を許可するかは、パソコンごとに決められます。" },
        ],
      },
      {
        kind: "steps",
        title: "パソコン同士をつなぐ",
        items: [
          { title: "両方でオンにする", body: "2 台のパソコンで、リモートをオンにします。Plyfold のバージョンと Tailscale ネットワークは、そろえておきます。" },
          { title: "片方でコードを出す", body: "追加するパソコンの「Plyfold Remote」で、コードを発行します。" },
          { title: "もう片方で入力する", body: "「端末を追加」で「パソコン」を選びます。一覧から相手のパソコンを選んで、6 桁のコードを入力します。" },
          { title: "承認は 1 回", body: "コードを出したパソコンで承認すると、両方向につながります。どちらかで登録を外すと、両方の連携が解除されます。" },
          { title: "作業を任せる", body: "コーディングのセッションで、`@` に続けてパソコンの名前を入れます。作業には、相手のパソコンにあるリポジトリが使われます。手元の未コミットや未 push の変更は含まれません。作業のブランチは、相手のパソコンに残ります。" },
        ],
      },
      {
        kind: "steps",
        title: "画面のないマシンで動かす",
        items: [
          { title: "サーバーを入れる", body: "Linux マシンのターミナルで、docs/server.md にあるコマンドを実行します。glibc 2.35 以降、`git`、使いたいエージェントが必要です。デスクトップ環境と root は要りません。" },
          { title: "マシンと一緒に起動させる", body: "`plyfold server install` を実行します。異常終了したときも、自動で起動し直します。" },
          { title: "ターミナルで登録する", body: "`plyfold server pair` を実行すると、QR コードとコードが出ます。スマホやパソコンで入力したら、そのターミナルで承認します。ここでも Tailscale を使います。" },
          { title: "フォルダーを追加する", body: "`plyfold server repo add` でフォルダーを追加すると、スマホからそこでセッションを始められます。" },
        ],
      },
      {
        kind: "table",
        title: "スマホでできること",
        fit: true,
        columns: ["", "読み取り\u200b専用", "読み書き", "フル\u200bアクセス"],
        rows: [
          ["会話、写真、変更と差分、ワークフローの進み具合を見る", "できる", "できる", "できる"],
          ["通知を受け取る", "できる", "できる", "できる"],
          ["セッションを始める。メッセージと写真を送る", "できない", "できる", "できる"],
          ["差分の行にコメントを付けて送る", "できない", "できる", "できる"],
          ["モード、モデル、effort を切り替える。エージェントを止める", "できない", "できる", "できる"],
          ["許可の確認と質問に答える", "できない", "できる", "できる"],
          ["リポジトリの準備コマンドを 1 回だけ許可する", "できない", "できる", "できる"],
          ["ワークフローを許可、拒否、停止する。ワークフローの質問に答える", "できない", "できる", "できる"],
          ["コミット、push、pull、PR の作成、マージ", "できない", "できない", "できる"],
        ],
        note: "長くて全体を表示できない確認やワークフローは、スマホでは拒否だけができます。許可はパソコンで行います。",
      },
      { kind: "callout", body: "「読み書き」にした端末は、エージェントを通じてパソコンでコマンドを実行できるのと同じです。「フルアクセス」での push やマージは、同じリポジトリを使う人にも影響します。どちらも、許可するのは自分の端末だけにしてください。" },
      { kind: "list", title: "パソコンでしかできないこと", items: ["ターミナル", "ファイルの直接編集", "設定、プロファイル、キーの変更", "プラグインのインストール", "セッションの完全な削除"] },
    ],
  },
  "git-and-diffs": {
    hero: shot("ja", "git-and-diffs"),
    sections: [
      {
        kind: "steps",
        title: "worktree からマージまで",
        items: [
          { title: "worktree", body: "コーディングのセッションには、それぞれ git worktree が作られます。開始ブランチは選べます。選ばなければ、リモートのデフォルトブランチから始まります。" },
          { title: "専用のポート", body: "各セッションに dev サーバー用のポートが割り当てられます。ポートは `PORT` と `PLYFOLD_PORT` でエージェントとセットアップ用スクリプトに渡ります。並べたセッション同士で 3000 番を取り合いません。" },
          { title: "レビュー", body: "⌘⇧D で差分を開きます。行の範囲を選んで、コメントを付けられます。たまったコメントは、まとめて 1 回のレビュー依頼としてエージェントに送れます。" },
          { title: "コミットかプルリクエスト", body: "Git のペインから、コミット、push、pull、`gh` でのプルリクエストの作成ができます。チェックが終わったときや、レビューが届いたときは、通知でわかります。" },
          { title: "マージ", body: "開始ブランチにマージするか、破棄します。それまで、手元のファイルは変わりません。" },
        ],
      },
      { kind: "demo", demo: "git" },
      { kind: "callout", body: "Git リポジトリでないフォルダーでも使えます。エージェントはそのフォルダーで直接作業します。ただし、比較と Git のペインは使えません。" },
    ],
  },
  "profiles-and-keys": {
    hero: shot("ja", "profiles"),
    sections: [
      {
        kind: "table",
        title: "プロファイルの例",
        columns: ["プロファイル", "認証", "分け方"],
        rows: [
          ["`claude-work`", "キーを使う公式 API", "キーは OS の資格情報ストアに保存"],
          ["`claude-personal`", "CLI 自身のログイン（サブスクリプション）", "専用の設定ディレクトリ"],
          ["`team-gateway`", "カスタムプロバイダー（ベース URL とキー）", "チームで運用するゲートウェイ用の専用のキー"],
          ["`codex`", "既定のプロファイル", "いつもの CLI のログイン。環境変数はそのまま"],
        ],
        note: "キーのフォールバック先にできるのは、API キーかカスタムプロバイダーのプロファイルだけです。CLI のログインやサブスクリプションのプロファイルは、フォールバック先になりません。サブスクリプション間の切り替えは、提供元の規約に反するおそれがあるためです。",
      },
      { kind: "shot", shot: shot("ja", "usage-limits", "ステータスバーの使用量の上限。サブスクリプションの各期間でどれだけ使ったかと、リセットまでの時間。") },
    ],
  },
  "built-in-tools": {
    hero: shot("ja", "browser-pane"),
    sections: [],
  },  plugins: {
    sections: [
      {
        kind: "list",
        title: "プラグインを持ち場から出さない仕組み",
        items: [
          "Plyfold はプラグインのネイティブコードを動かしません。コマンドとプロバイダーは宣言だけでできています。",
          "JavaScript で書いた変換、レポート、フック、ソースは、QuickJS のサンドボックスで動きます。スクリプトはファイル、タイマー、キーに触れられません。宣言したホスト以外との通信もできません。",
          "権限は `plugin.json` で宣言します。Plyfold はインストールの前に、その権限をわかりやすい言葉で表示します。宣言していない権限が要る呼び出しは、失敗します。",
          "リポジトリの `.plyfold/plugins` に置いたプラグインは、承認するまで読み込まれません。ファイルが変わるたびに、もう一度承認が必要です。",
          "プラグインのフックは、「プラグイン」の画面で止められます。",
        ],
      },
      {
        kind: "steps",
        title: "プラグインを入れる",
        items: [
          { title: "`.plyfold-plugin` ファイル", body: "プラグインは、フォルダーを zip にした 1 つのファイルで配ります。" },
          { title: "開く", body: "「プラグイン」の画面で「手動インストール」を選ぶか、ウィンドウにドロップするか、Finder やエクスプローラーから開きます。" },
          { title: "できることを確かめる", body: "Plyfold は、名前、バージョン、コマンド、フックに加えて、権限をわかりやすい言葉で表示します。プラグインが通信できるホストもすべて表示します。確かめて追加を選ぶまで、何もインストールされません。" },
          { title: "公式プラグイン", body: "OpenKodo プロバイダーなどの公式プラグインは、アプリとは別のリポジトリ plyfold-plugins から出しています。" },
        ],
      },
      {
        kind: "table",
        title: "スクリプトの制限",
        columns: ["", "変換、レポート", "フック", "ソース"],
        rows: [
          ["スクリプトの大きさ", "64 KB", "64 KB", "64 KB"],
          ["1 回の計算時間", "2 秒", "2 秒", "2 秒"],
          ["メモリ", "32 MB", "32 MB", "32 MB"],
          ["実行全体（待ち時間を含む）", "—", "15 分", "30 秒"],
          ["入力", "2 MB", "—", "—"],
          ["出力", "512 KB", "—", "100 件"],
        ],
        note: "数値は docs/plugin-guide.md のリファレンスに基づいています。このページの機能は、すべて Plyfold 0.25 以降で使えます。",
      },
    ],
  },
};

const zhCN: Partial<Record<FeatureSlug, FeatureExtra>> = {
  compare: {
    sections: [
      { kind: "demo", demo: "combine" },
      {
        kind: "steps",
        title: "比较的流程",
        items: [
          { title: "开始", body: "在新建会话界面上方的标签中选择“并行比较”，选择 2 到 4 个配置文件。同一指令会在每个候选的 worktree 中运行。" },
          { title: "运行", body: "候选并排打开，各自在自己的分支上同时工作。" },
          { title: "验证", body: "在每个 worktree 中运行测试、类型检查或构建。结果与候选的版本一起保存，候选发生变化后会标记为过期。" },
          { title: "判定", body: "判定用的智能体读取每个候选的差异、耗时、令牌和费用，并在自己的会话中给出答复；比较界面会标记它选中的候选。也可以逐个审查候选，把发现作为修改请求发回。" },
          { title: "组合、合并或创建 PR", body: "可以从两个候选中挑选 hunk，汇集成新的候选；然后合并到起始分支，或直接从比较界面创建拉取请求。" },
        ],
      },
      {
        kind: "list",
        title: "历史中保留的内容",
        items: ["采用的候选", "更改数量", "验证结果及其输出", "采用的理由（可选，之后可编辑）"],
        note: "过去的比较可以按仓库、配置文件和验证结果（全部通过、有失败、未验证）筛选。",
      },
      { kind: "callout", body: "比较是为每个候选分别运行同一指令，而不是让多个模型分担一次运行。" },
    ],
  },
  workflows: {
    sections: [
      {
        kind: "table",
        title: "该用哪一种",
        columns: ["", "委派", "工作流", "Ultra 工作流"],
        rows: [
          ["适合", "一个任务", "步骤明确的许多任务", "有目标但步骤尚未确定的工作"],
          ["由谁协调", "发起的智能体", "智能体编写的脚本，在隔离的运行时中执行", "负责计划和检查的编排会话"],
          ["会话", "一个", "每次运行最多 50 个，默认同时 4 个，最多 8 个", "编排会话之外最多 50 个，默认同时 4 个，最多 8 个"],
          ["开始之前", "没有批准步骤；以完全访问启动时，原则上会先询问你", "以卡片显示脚本和限制", "你自己启动的会立即运行；智能体请求的会以卡片显示目标和限制，等待你允许"],
          ["时间", "—", "最长 4 小时", "最长 4 小时"],
          ["结果", "子会话的答复返回给父会话", "脚本的返回值以消息形式送达", "编排者的总结以消息形式送达"],
        ],
        note: "上限来自 docs/workflows.md，今后可能变化。",
      },
    ],
  },
  sessions: {
    hero: shot("zh-CN", "panes"),
    sections: [
      { kind: "demo", demo: "inbox" },
      {
        kind: "table",
        title: "会话状态",
        columns: ["状态", "含义"],
        rows: [
          ["运行中", "智能体正在处理一轮"],
          ["等待授权", "在运行工具前停下来请求许可"],
          ["无响应", "一轮进行中已有一段时间没有收到任何内容。这段时间可以在设置中更改"],
          ["空闲", "本轮已结束，等待你的下一条消息"],
          ["已停止", "智能体的进程已停止。会话可以重新打开"],
          ["错误", "智能体启动或运行失败"],
        ],
      },
      { kind: "shot", shot: { file: "side-chat", alt: "正在运行测试的会话旁边打开了侧边对话，回答关于主对话的问题", caption: "侧边对话（⌘J）：在会话旁边打开只读分叉，原会话继续工作。" } },
      { kind: "shot", shot: shot("zh-CN", "composer", "输入框：模型、effort 和模式，以及上下文用量。") },
      {
        kind: "table",
        title: "键盘快捷键",
        keys: true,
        columns: ["按键", "操作"],
        rows: [
          ["⌘N", "新建会话"],
          ["⌘⇧N", "新建视图"],
          ["⌘K", "搜索"],
          ["⌘F", "在页面中查找"],
          ["⌘,", "设置"],
          ["⌘B", "显示或隐藏侧边栏"],
          ["⌘.", "停止"],
          ["⌘U", "附加文件"],
          ["⌘\\  ⌘⇧\\", "向右拆分、向下拆分"],
          ["⌘]  ⌘[", "在窗格之间移动焦点"],
          ["⌘=  ⌘-  ⌘0", "放大、缩小、还原"],
          ["⌘⇧D", "差异"],
          ["⌘J", "侧边对话"],
          ["⌘1–⌘9", "切换标签页（超过标签页数量的数字打开最后一个）"],
          ["⌃⌘1–⌃⌘9", "按标题栏中的位置切换视图"],
          ["⌘W", "关闭标签页"],
          ["⇧⇥", "依次切换模式"],
        ],
        note: "在 Windows 上，⌘ 换成 Ctrl，⌃⌘ 换成 Ctrl+Shift。快捷键可以在设置中更改。",
      },
    ],
  },
  remote: {
    sections: [
      { kind: "demo", demo: "phones" },
      {
        kind: "steps",
        title: "从开启到配对",
        items: [
          { title: "准备", body: "在电脑上运行 Plyfold，并让电脑保持唤醒。在电脑和手机上都安装 Tailscale，用同一账号登录，并启用 MagicDNS 和 HTTPS 证书。" },
          { title: "开启", body: "在电脑上通过左侧边缘的图标打开“Plyfold Remote”，开启远程。Plyfold 会自动设置 `tailscale serve`，以后每次启动也会自动连接。首次使用时，Tailscale 可能会请你允许。" },
          { title: "在手机上打开", body: "在电脑上选择“添加设备”，用手机扫描二维码，把页面添加到主屏幕，再从新图标打开。在 iPhone 和 iPad 上，只有从主屏幕打开才能收到通知。" },
          { title: "配对并批准", body: "在手机上输入电脑上显示的 6 位代码，然后在电脑上批准。代码 10 分钟内有效，只能使用一次。" },
          { title: "选择权限", body: "手机起初为只读。要从手机发送和回答，请在电脑上把该设备设为“读写”。设为“完全访问”后，还可以提交、推送、创建 PR 和合并。" },
        ],
      },
      { kind: "demo", demo: "pairing" },
      {
        kind: "steps",
        title: "在手机上添加电脑",
        items: [
          { title: "获取代码", body: "在要添加的电脑上打开“Plyfold Remote”，开启远程，然后选择“添加设备”获取代码。需要 Plyfold 0.31 或更高版本，并位于同一个 tailnet。" },
          { title: "在手机上添加", body: "在手机的“设置”中点“添加电脑”，从列表中选择或输入地址，然后输入代码。" },
          { title: "在那台电脑上批准", body: "在新添加的电脑上批准这部手机。手机的权限可在每台电脑上分别设置。" },
        ],
      },
      {
        kind: "steps",
        title: "连接两台电脑",
        items: [
          { title: "两台都开启远程", body: "两台电脑需要相同版本的 Plyfold，并位于同一个 tailnet。" },
          { title: "在一台上获取代码", body: "在要添加的电脑的“Plyfold Remote”中获取代码。" },
          { title: "在另一台上输入", body: "选择“添加设备”中的“电脑”，从列表中选中对方的电脑，然后输入 6 位代码。" },
          { title: "只需批准一次", body: "在显示代码的电脑上批准后，双向连接就建立了。在任意一台上移除，两边都会断开。" },
          { title: "交接工作", body: "在编程会话中输入 `@` 和电脑的名称。工作使用那台电脑上的仓库副本，不包含你未提交或未推送的更改。工作分支保留在那台电脑上。" },
        ],
      },
      {
        kind: "steps",
        title: "在没有屏幕的机器上运行",
        items: [
          { title: "安装服务器", body: "在 Linux 机器的终端中，运行 docs/server.md 中的命令。需要 glibc 2.35 或更高版本、`git` 和想用的智能体，不需要桌面环境和 root。" },
          { title: "随机器一起启动", body: "运行 `plyfold server install`。异常退出后也会自动重新启动。" },
          { title: "在终端中配对", body: "运行 `plyfold server pair`，会显示二维码和代码。在手机或电脑上输入后，在该终端中批准。这里同样需要 Tailscale。" },
          { title: "添加文件夹", body: "用 `plyfold server repo add` 添加文件夹后，就可以从手机在其中开始会话。" },
        ],
      },
      {
        kind: "table",
        title: "手机能做什么",
        fit: true,
        columns: ["", "只读", "读写", "完全访问"],
        rows: [
          ["查看对话、照片、更改和工作流进度", "可以", "可以", "可以"],
          ["接收通知", "可以", "可以", "可以"],
          ["新建会话，发送消息和照片", "不可以", "可以", "可以"],
          ["在差异的行上评论并发送", "不可以", "可以", "可以"],
          ["切换模式、模型和 effort，停止智能体", "不可以", "可以", "可以"],
          ["回答授权请求和提问", "不可以", "可以", "可以"],
          ["允许仓库的准备命令运行一次", "不可以", "可以", "可以"],
          ["允许、拒绝、回答和停止工作流", "不可以", "可以", "可以"],
          ["提交、推送、拉取、创建 PR 和合并", "不可以", "不可以", "可以"],
        ],
        note: "内容过长、无法完整显示的授权请求或工作流，在手机上只能拒绝。请在电脑上允许。",
      },
      { kind: "callout", body: "“读写”就相当于允许在你的电脑上运行命令，因为智能体会照做。“完全访问”下的推送和合并还会影响共用该仓库的人。请只对自己的设备开放。" },
      { kind: "list", title: "只能在电脑上做的事", items: ["终端", "直接编辑文件", "更改设置、配置文件和密钥", "安装插件", "彻底删除会话"] },
    ],
  },
  "git-and-diffs": {
    hero: shot("zh-CN", "git-and-diffs"),
    sections: [
      {
        kind: "steps",
        title: "从 worktree 到合并",
        items: [
          { title: "worktree", body: "每个编码会话都有自己的 git worktree。起始分支可以选择，默认是远程的默认分支。" },
          { title: "专属端口", body: "每个会话都会分配一个开发服务器端口，以 `PORT` 和 `PLYFOLD_PORT` 传给智能体和初始化脚本，并排的会话不会争用 3000 端口。" },
          { title: "审查", body: "⌘⇧D 打开差异。对行范围添加评论，并作为一次审查请求发送给智能体。" },
          { title: "提交或创建拉取请求", body: "在 Git 窗格中提交、推送、拉取，或用 `gh` 创建拉取请求。检查结束或收到审查时会通知你。" },
          { title: "合并", body: "合并到起始分支，或丢弃更改。在此之前，你自己的检出不会改变。" },
        ],
      },
      { kind: "demo", demo: "git" },
      { kind: "callout", body: "不是 git 仓库的文件夹也可以使用。智能体直接在该文件夹中工作，但没有比较和 Git 窗格。" },
    ],
  },
  "profiles-and-keys": {
    hero: shot("zh-CN", "profiles"),
    sections: [
      {
        kind: "table",
        title: "配置文件示例",
        columns: ["配置文件", "认证", "隔离方式"],
        rows: [
          ["`claude-work`", "使用密钥的官方 API", "密钥保存在系统的凭据存储中"],
          ["`claude-personal`", "CLI 自身的登录（订阅）", "独立的配置目录"],
          ["`team-gateway`", "自定义提供商（基础 URL 加密钥）", "团队自建网关专用的密钥"],
          ["`codex`", "默认配置文件", "沿用平时的 CLI 登录，环境变量原样传递"],
        ],
        note: "密钥回退只会切换到使用 API 密钥或自定义提供商的配置文件。使用 CLI 登录或订阅的配置文件不会作为回退目标，因为在订阅之间切换可能违反提供商的条款。",
      },
      { kind: "shot", shot: shot("zh-CN", "usage-limits", "状态栏中的用量上限：订阅各时段已使用的额度和重置时间。") },
    ],
  },
  "built-in-tools": {
    hero: shot("zh-CN", "browser-pane"),
    sections: [],
  },  plugins: {
    sections: [
      {
        kind: "list",
        title: "让插件守在自己的位置",
        items: [
          "Plyfold 从不运行插件中的原生代码。命令和提供商只是声明。",
          "转换、报告、钩子和来源是在 QuickJS 沙箱中运行的 JavaScript，无法访问文件、定时器和密钥，也只能连接插件声明的主机。",
          "权限在 `plugin.json` 中声明，安装前以易懂的文字显示。调用未声明的功能会失败。",
          "放在仓库 `.plyfold/plugins` 中的插件，在你批准之前不会加载；其文件一有变化，就会再次请求批准。",
          "可以在“插件”界面中关闭某个插件的钩子。",
        ],
      },
      {
        kind: "steps",
        title: "安装插件",
        items: [
          { title: "`.plyfold-plugin` 文件", body: "插件以一个文件分发：插件文件夹的 zip。" },
          { title: "打开它", body: "在“插件”界面中选择“手动安装”，拖放到窗口上，或在访达或资源管理器中打开。" },
          { title: "确认它能做什么", body: "Plyfold 会以易懂的文字显示名称、版本、命令、钩子和权限，以及插件能连接的每个主机。你确认之前，什么都不会添加。" },
          { title: "官方插件", body: "OpenKodo 提供商等官方插件，从独立于应用的仓库 plyfold-plugins 发布。" },
        ],
      },
      {
        kind: "table",
        title: "脚本限制",
        columns: ["", "转换、报告", "钩子", "来源"],
        rows: [
          ["脚本大小", "64 KB", "64 KB", "64 KB"],
          ["单次计算时间", "2 秒", "2 秒", "2 秒"],
          ["内存", "32 MB", "32 MB", "32 MB"],
          ["整次运行（含等待）", "—", "15 分钟", "30 秒"],
          ["输入", "2 MB", "—", "—"],
          ["输出", "512 KB", "—", "100 项"],
        ],
        note: "数值来自 docs/plugin-guide.md 的参考部分。本页的全部功能需要 Plyfold 0.25 或更高版本。",
      },
    ],
  },
};

export const featureExtras: Record<Locale, Partial<Record<FeatureSlug, FeatureExtra>>> = { en, ja: jaSpacing(ja), "zh-CN": zhCN };

// ---- FAQ (/faq) ----

export type Faq = { name: string; title: string; lead: string; items: { q: string; a: string }[] };

export const faqs: Record<Locale, Faq> = {
  en: {
    name: "FAQ",
    title: "Questions people ask.",
    lead: "What Plyfold does and does not do, in short answers.",
    items: [
      { q: "What do the agents cost?", a: "Plyfold does not pay for them. Each CLI's subscription or API key is billed as usual." },
      { q: "Where do my keys go?", a: "They are kept in the OS credential store and passed to the agent as environment variables when it starts. They are sent only to the endpoint the profile is set up for and to where its usage is read. Plyfold has no server of its own to send them to." },
      { q: "Do I still need the CLIs?", a: "Yes. Plyfold is the window that runs each agent over ACP; it does not include the agents. Claude Code and Codex run through an ACP adapter, fetched by `npx`." },
      { q: "Does my own checkout change?", a: "No. Each session works in a worktree of its own, and changes reach your branch only when you merge them." },
      { q: "Which systems does it run on?", a: "macOS and Windows 10/11. The Linux build is a preview. Plyfold Server runs without a window on Linux, x64 and ARM64." },
      { q: "Can I use it from my phone?", a: "Yes, with Plyfold Remote, which is in beta. It opens in the phone's browser and connects to your own computer over Tailscale, which both need. It is not a store app, and the computer has to be awake." },
      { q: "Does it work without a git repository?", a: "Yes. The agent works in the folder itself, without comparisons or the Git pane." },
      { q: "Does Compare split one task across models?", a: "No. Each candidate runs the same prompt on its own, and you pick one of the results." },
    ],
  },
  ja: jaSpacing({
    name: "よくある質問",
    title: "よく聞かれること。",
    lead: "Plyfold がすることとしないことについて、短く答えます。",
    items: [
      { q: "エージェントの料金は？", a: "Plyfold は肩代わりしません。各 CLI のサブスクリプションや API キーの料金が、そのままかかります。" },
      { q: "キーはどこに送られますか？", a: "OS の資格情報ストアに保存したうえで、起動時に環境変数としてエージェントに渡します。送り先は、プロファイルで設定した接続先と、その使用量の取得先だけです。Plyfold 独自のサーバーはありません。" },
      { q: "CLI は別に必要ですか？", a: "必要です。Plyfold は ACP で各エージェントを動かすアプリで、エージェント自体は含みません。Claude Code と Codex は、`npx` で取得する ACP アダプター経由で動きます。" },
      { q: "手元のファイルは変わりますか？", a: "変わりません。各セッションは専用の worktree で作業します。変更がブランチに入るのはマージしたときだけです。" },
      { q: "対応 OS は？", a: "macOS と Windows 10/11 です。Linux 版はプレビュー版です。画面なしで動く Plyfold Server は、Linux の x64 と ARM64 で使えます。" },
      { q: "スマホからも使えますか？", a: "Plyfold Remote（ベータ版）で使えます。ストアで配布するアプリではなく、スマホのブラウザで開きます。通信には Tailscale を使うので、パソコンとスマホの両方に入れておきます。使うあいだは、パソコンを起動したままにしておきます。" },
      { q: "Git リポジトリでなくても使えますか？", a: "使えます。エージェントはそのフォルダーで直接作業します。ただし、比較と Git のペインは使えません。" },
      { q: "比較は 1 つの作業を複数のモデルで分担するものですか？", a: "いいえ。各候補が同じ指示を別々に実行します。その結果から 1 つを選びます。" },
    ],
  }),
  "zh-CN": {
    name: "常见问题",
    title: "常见问题。",
    lead: "简短说明 Plyfold 做什么、不做什么。",
    items: [
      { q: "智能体的费用怎么算？", a: "Plyfold 不代为支付。各 CLI 的订阅或 API 密钥照常计费。" },
      { q: "密钥会被发送到哪里？", a: "密钥保存在系统的凭据存储中，在启动时以环境变量传给智能体。它们只会发送到配置文件中设置的端点及其用量的读取位置。Plyfold 没有自己的服务器。" },
      { q: "还需要安装 CLI 吗？", a: "需要。Plyfold 是通过 ACP 运行各智能体的界面，不包含智能体本身。Claude Code 和 Codex 通过由 `npx` 获取的 ACP 适配器运行。" },
      { q: "我自己的检出会改变吗？", a: "不会。每个会话都在自己的 worktree 中工作，只有在你合并时更改才会进入你的分支。" },
      { q: "支持哪些系统？", a: "macOS 和 Windows 10/11。Linux 版本为预览版。不带界面的 Plyfold Server 可在 x64 和 ARM64 的 Linux 上运行。" },
      { q: "可以用手机吗？", a: "可以，使用 Plyfold Remote（测试版）。在手机浏览器中打开，通过 Tailscale 连接到你自己的电脑，两边都需要 Tailscale。它不是应用商店里的应用，使用时电脑需要保持唤醒。" },
      { q: "不是 git 仓库也能用吗？", a: "可以。智能体直接在该文件夹中工作，但没有比较和 Git 窗格。" },
      { q: "比较是把一个任务分给多个模型吗？", a: "不是。每个候选分别运行同一指令，你从结果中选择一个。" },
    ],
  },
};
