// The deeper parts of the feature pages (flows, tables, extra screenshots) and the FAQ, in every
// locale. Facts come from Plyfold's README, CHANGELOG, docs/workflows.md, docs/agents.md and
// answers from the main Plyfold session. Screenshots are in assets/screens (see its README.md for
// how they were made). Don't add: numbers for the Stalled timeout, adapter versions, or how a
// child session's permission mode is chosen. Plugin numbers come only from the Reference of
// docs/plugin-guide.md. Text in `backticks` renders as inline code.

import type { Locale } from "./i18n.ts";
import type { FeatureSlug } from "./pages.ts";

export type ScreenFile =
  | "compare-candidates"
  | "side-chat"
  | "open-artifact"
  | "panes"
  | "composer"
  | "git-and-diffs"
  | "git-pane"
  | "profiles"
  | "usage-limits"
  | "browser-pane"
  | "superweave";

export type Shot = { file: ScreenFile; alt: string; caption?: string };

export type Section =
  | { kind: "steps"; title: string; items: { title: string; body: string }[] }
  | { kind: "list"; title: string; items: string[]; note?: string }
  | { kind: "table"; title: string; columns: string[]; rows: string[][]; note?: string; keys?: boolean }
  | { kind: "shot"; shot: Shot }
  | { kind: "callout"; body: string };

export type FeatureExtra = { hero?: Shot; sections: Section[] };

const alts: Record<Locale, Record<Exclude<ScreenFile, "compare-candidates" | "side-chat" | "open-artifact">, string>> = {
  en: {
    panes: "Four panes with working, waiting-for-permission, idle and stalled sessions, and their states in the sidebar",
    composer: "The composer close up: model and effort menu, mode, and context usage",
    "git-and-diffs": "A session beside the diff of all its changes, with one comment on a line of forecast.ts",
    "git-pane": "The Git pane: branch, worktree, upstream, and PR #42 with its review and checks",
    profiles: "Profile settings: claude-work uses an API key shown by its last 4 characters, with the connection test result and usage",
    "usage-limits": "The header's usage limits opened: 5-hour and weekly remaining for a subscription",
    "browser-pane": "The browser pane next to a session, showing the worktree's dev server on localhost:3142",
    superweave: "A running Superweave: the side panel lists child sessions by phase with profile, model, effort and elapsed time",
  },
  ja: {
    panes: "4 つのペインに、作業中、許可待ち、待機中、無応答のセッションが並び、サイドバーにそれぞれの状態が出ている画面",
    composer: "入力欄のアップ。モデルと effort のメニュー、モード、コンテキストの使用量",
    "git-and-diffs": "セッションの隣に全変更の差分を開き、forecast.ts の 1 行にコメントを付けている画面",
    "git-pane": "Git のペイン。ブランチ、worktree、上流、プルリクエスト #42 とそのレビューとチェック",
    profiles: "プロファイルの設定画面。claude-work は API キーを末尾 4 文字で表示し、接続テストの結果と使用量が出ている",
    "usage-limits": "ヘッダーの使用量の上限を開いた画面。サブスクリプションの 5 時間と週の残り",
    "browser-pane": "セッションの隣のブラウザのペインで、worktree の dev サーバー（localhost:3142）を開いている画面",
    superweave: "実行中の Superweave。サイドパネルに子セッションがフェーズごとに並び、プロファイル、モデル、effort、経過時間が出ている",
  },
  "zh-CN": {
    panes: "四个窗格中分别是运行中、等待授权、空闲和无响应的会话，侧边栏显示它们的状态",
    composer: "输入框特写：模型和 effort 菜单、模式以及上下文用量",
    "git-and-diffs": "会话旁边打开了全部更改的差异，并在 forecast.ts 的一行上添加了评论",
    "git-pane": "Git 窗格：分支、worktree、上游，以及拉取请求 #42 及其审查和检查",
    profiles: "配置文件设置：claude-work 使用 API 密钥，只显示最后 4 个字符，并显示连接测试结果和用量",
    "usage-limits": "展开标题栏中的用量上限：订阅的 5 小时和每周剩余额度",
    "browser-pane": "会话旁边的浏览器窗格，显示 worktree 的开发服务器（localhost:3142）",
    superweave: "运行中的 Superweave：侧边面板按阶段列出子会话，并显示配置文件、模型、effort 和已用时间",
  },
};

function shot(locale: Locale, file: keyof (typeof alts)["en"], caption?: string): Shot {
  return { file, alt: alts[locale][file], caption };
}

const en: Partial<Record<FeatureSlug, FeatureExtra>> = {
  compare: {
    sections: [
      {
        kind: "steps",
        title: "How a comparison runs",
        items: [
          { title: "Start", body: "Turn on Compare on the new session screen and pick 2 to 4 profiles. The same prompt runs in a worktree per candidate." },
          { title: "Run", body: "The candidates open side by side and work at the same time, each on a branch of its own." },
          { title: "Verify", body: "Run tests, a type check or a build in every worktree. Results are saved with the candidate's revision and marked stale when it changes." },
          { title: "Judge", body: "A reviewer agent reads each candidate's diff, time, tokens and cost and answers in a session of its own; the comparison marks the candidate it names. You can also review each candidate and send the findings back as a revision request." },
          { title: "Merge or combine", body: "Merge the pick into the original branch, or gather files chosen from several candidates in a new worktree." },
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
  superweave: {
    hero: shot("en", "superweave"),
    sections: [
      {
        kind: "table",
        title: "Delegate or Superweave",
        columns: ["", "delegate", "Superweave"],
        rows: [
          ["Sessions", "One child session", "Many: up to 50 per run, 8 at once"],
          ["How", "The parent agent asks for it directly", "The parent agent writes JavaScript; Plyfold runs it in an isolated runtime"],
          ["Before it starts", "No approval step", "A card shows the script, the profiles it uses and its limits. Nothing runs until you allow it"],
          ["Result", "The child's answer returns to the parent; the rest of a long answer is read with `read_result`", "The script's return value reaches the parent as a message when it ends"],
          ["In the window", "Listed under the parent in the sidebar", "Listed under the parent; the Superweave tab shows the phases and each session's state"],
        ],
        note: "Limits from docs/workflows.md. They may change.",
      },
    ],
  },
  sessions: {
    hero: shot("en", "panes"),
    sections: [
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
          ["⌘W", "Close the tab"],
          ["⇧⇥", "Cycle modes"],
        ],
        note: "On Windows, ⌘ is Ctrl. Shortcuts can be changed in Settings.",
      },
    ],
  },
  "git-and-diffs": {
    hero: shot("en", "git-and-diffs"),
    sections: [
      {
        kind: "steps",
        title: "From worktree to merge",
        items: [
          { title: "A worktree", body: "Each coding session gets a git worktree. The repository's setup script runs in a login shell before the agent starts (Settings → Repositories)." },
          { title: "A port of its own", body: "Each session gets a port for its dev server, passed as `PORT` and `PLYFOLD_PORT` to the agent and the setup script, so sessions side by side never fight over port 3000." },
          { title: "Review", body: "⌘⇧D opens the diff. Comment on line ranges and send the comments to the agent as one review request." },
          { title: "Commit or open a pull request", body: "From the Git pane: commit, push, pull, or open a pull request with `gh` and follow its checks." },
          { title: "Merge", body: "Merge into the original branch, or discard. Your own checkout stays as it is until then." },
        ],
      },
      { kind: "shot", shot: shot("en", "git-pane", "The Git pane: branch, worktree, upstream, and the pull request with its review and checks.") },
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
      { kind: "shot", shot: shot("en", "usage-limits", "Usage limits in the header: what is left of a subscription's windows.") },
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
          "A plugin's hooks can be turned off in Settings → Plugins.",
        ],
      },
      {
        kind: "steps",
        title: "Install a plugin",
        items: [
          { title: "A `.plyfold-plugin` file", body: "A plugin is shared as one file: a zip of the plugin folder." },
          { title: "Open it", body: "Install it from Settings → Plugins → Install from file, drop it on the window, or open it from Finder or Explorer." },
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
      {
        kind: "steps",
        title: "比較の流れ",
        items: [
          { title: "開始", body: "新しいセッションの画面で「比較」をオンにし、プロファイルを 2〜4 個選びます。同じ指示が候補ごとの worktree で走ります。" },
          { title: "実行", body: "候補は横に並んで開き、それぞれ専用のブランチで同時に作業します。" },
          { title: "検証", body: "テスト、型チェック、ビルドを各 worktree で実行します。結果は候補のリビジョンと一緒に保存され、候補が変わると「古い」と表示されます。" },
          { title: "判定", body: "判定役のエージェントが各候補の差分、時間、トークン、費用を読み、自分のセッションで答えます。比較の画面では、名指しされた候補に印が付きます。候補ごとにレビューし、指摘を修正依頼として送ることもできます。" },
          { title: "マージか組み合わせ", body: "選んだ候補を元のブランチにマージします。または、複数の候補から選んだファイルを新しい worktree に集めます。" },
        ],
      },
      {
        kind: "list",
        title: "履歴に残るもの",
        items: ["採用した候補", "変更の件数", "検証の結果と出力", "採用した理由（任意、あとから編集できる）"],
        note: "過去の比較は、リポジトリ、プロファイル、検証の結果（すべて成功、失敗あり、未検証）で絞り込めます。",
      },
      { kind: "callout", body: "比較は、1 つの実行を複数のモデルで分担するものではなく、同じ指示を候補ごとに別々に実行するものです。" },
    ],
  },
  superweave: {
    hero: shot("ja", "superweave"),
    sections: [
      {
        kind: "table",
        title: "delegate と Superweave の違い",
        columns: ["", "delegate", "Superweave"],
        rows: [
          ["セッション", "子セッション 1 件", "多数。1 回の実行で最大 50 件、同時に最大 8 件"],
          ["進め方", "親のエージェントが直接頼む", "親のエージェントが JavaScript を書き、Plyfold が隔離された環境で実行する"],
          ["開始の前", "承認の手順はない", "スクリプト、使うプロファイル、上限をカードで見せる。許可するまで何も動かない"],
          ["結果", "子の答えが親に返る。長い答えの残りは `read_result` で読む", "スクリプトの戻り値が、終わったときに親へメッセージとして届く"],
          ["画面", "サイドバーで親の下に並ぶ", "親の下に並び、Superweave タブにフェーズと各セッションの状態が出る"],
        ],
        note: "上限は docs/workflows.md によります。今後変わることがあります。",
      },
    ],
  },
  sessions: {
    hero: shot("ja", "panes"),
    sections: [
      {
        kind: "table",
        title: "セッションの状態",
        columns: ["状態", "意味"],
        rows: [
          ["作業中", "エージェントがターンを処理している"],
          ["許可待ち", "ツールを実行する前に、許可を求めて止まっている"],
          ["無応答", "ターンの途中で、しばらく何も届いていない。この時間は設定で変えられる"],
          ["待機中", "ターンが終わり、次のメッセージを待っている"],
          ["停止", "エージェントのプロセスが止まっている。セッションは開き直せる"],
          ["エラー", "エージェントの起動か実行に失敗した"],
        ],
      },
      { kind: "shot", shot: { file: "side-chat", alt: "テストを実行中のセッションの横にサイドチャットを開き、元の会話についての質問に答えている画面", caption: "サイドチャット（⌘J）。セッションの読み取り専用のフォークを横に開き、元のセッションは作業を続けます。" } },
      { kind: "shot", shot: shot("ja", "composer", "入力欄。モデル、effort、モードと、コンテキストの使用量。") },
      {
        kind: "table",
        title: "キーボードショートカット",
        keys: true,
        columns: ["キー", "操作"],
        rows: [
          ["⌘N", "新しいセッション"],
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
          ["⌘W", "タブを閉じる"],
          ["⇧⇥", "モードを順に切り替え"],
        ],
        note: "Windows では ⌘ の代わりに Ctrl を使います。ショートカットは設定で変えられます。",
      },
    ],
  },
  "git-and-diffs": {
    hero: shot("ja", "git-and-diffs"),
    sections: [
      {
        kind: "steps",
        title: "worktree からマージまで",
        items: [
          { title: "worktree", body: "コーディングのセッションには、それぞれ git worktree が作られます。リポジトリのセットアップ用スクリプトが、エージェントの起動前にログインシェルで走ります（設定 → リポジトリ）。" },
          { title: "専用のポート", body: "各セッションに dev サーバー用のポートが割り当てられ、`PORT` と `PLYFOLD_PORT` としてエージェントとセットアップ用スクリプトに渡ります。並べたセッション同士で 3000 番を取り合いません。" },
          { title: "レビュー", body: "⌘⇧D で差分を開きます。行の範囲にコメントを付け、まとめて 1 回のレビュー依頼としてエージェントに送れます。" },
          { title: "コミットかプルリクエスト", body: "Git のペインから、コミット、push、pull、`gh` でのプルリクエストの作成ができ、チェックの結果も追えます。" },
          { title: "マージ", body: "元のブランチにマージするか、破棄します。それまで、手元のチェックアウトは変わりません。" },
        ],
      },
      { kind: "shot", shot: shot("ja", "git-pane", "Git のペイン。ブランチ、worktree、上流、プルリクエストとそのレビューとチェック。") },
      { kind: "callout", body: "Git リポジトリでないフォルダでも使えます。エージェントはそのフォルダで直接作業し、比較と Git のペインは使えません。" },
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
          ["`claude-work`", "キーを使う公式 API", "キーは OS の認証情報ストアに保存"],
          ["`claude-personal`", "CLI 自身のログイン（サブスクリプション）", "専用の設定ディレクトリ"],
          ["`team-gateway`", "カスタムプロバイダー（ベース URL とキー）", "チームで運用するゲートウェイ用の専用のキー"],
          ["`codex`", "既定のプロファイル", "いつもの CLI のログイン。環境変数はそのまま"],
        ],
        note: "キーのフォールバック先にできるのは、API キーかカスタムプロバイダーのプロファイルだけです。CLI のログインやサブスクリプションのプロファイルは、フォールバック先になりません。サブスクリプション間の切り替えは、提供元の規約に反するおそれがあるためです。",
      },
      { kind: "shot", shot: shot("ja", "usage-limits", "ヘッダーの使用量の上限。サブスクリプションの各期間の残り。") },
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
          "変換、レポート、フック、ソースは JavaScript で書き、QuickJS のサンドボックスで動きます。スクリプトはファイル、タイマー、キーに触れられず、宣言したホスト以外とは通信できません。",
          "権限は `plugin.json` で宣言します。Plyfold はインストールの前に、その権限を平易な言葉で表示します。宣言していない呼び出しは失敗します。",
          "リポジトリの `.plyfold/plugins` に置いたプラグインは、利用者が承認するまで読み込まれません。ファイルが変わるたびに、承認を求め直します。",
          "プラグインのフックは、設定 → プラグイン で止められます。",
        ],
      },
      {
        kind: "steps",
        title: "プラグインを入れる",
        items: [
          { title: "`.plyfold-plugin` ファイル", body: "プラグインは、フォルダを zip にした 1 つのファイルで配ります。" },
          { title: "開く", body: "設定 → プラグイン → ファイルから追加 で選ぶか、ウィンドウにドロップするか、Finder やエクスプローラーから開きます。" },
          { title: "できることを確かめる", body: "Plyfold は、名前、バージョン、コマンド、フックと権限を平易な言葉で示し、プラグインが通信できるホストもすべて表示します。利用者が確かめて追加を選ぶまで、何も入りません。" },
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
        note: "数値は docs/plugin-guide.md のリファレンスによります。このページの機能は、すべて Plyfold 0.25 以降で使えます。",
      },
    ],
  },
};

const zhCN: Partial<Record<FeatureSlug, FeatureExtra>> = {
  compare: {
    sections: [
      {
        kind: "steps",
        title: "比较的流程",
        items: [
          { title: "开始", body: "在新建会话界面中打开“比较”，选择 2 到 4 个配置文件。同一指令会在每个候选的 worktree 中运行。" },
          { title: "运行", body: "候选并排打开，各自在自己的分支上同时工作。" },
          { title: "验证", body: "在每个 worktree 中运行测试、类型检查或构建。结果与候选的版本一起保存，候选发生变化后会标记为过期。" },
          { title: "判定", body: "判定用的智能体读取每个候选的差异、耗时、令牌和费用，并在自己的会话中给出答复；比较界面会标记它选中的候选。也可以逐个审查候选，把发现作为修改请求发回。" },
          { title: "合并或组合", body: "把选中的候选合并到原分支，或把从多个候选中选出的文件汇集到新的 worktree 中。" },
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
  superweave: {
    hero: shot("zh-CN", "superweave"),
    sections: [
      {
        kind: "table",
        title: "delegate 与 Superweave 的区别",
        columns: ["", "delegate", "Superweave"],
        rows: [
          ["会话", "一个子会话", "多个：每次运行最多 50 个，同时最多 8 个"],
          ["方式", "父智能体直接发起", "父智能体编写 JavaScript，由 Plyfold 在隔离的运行时中执行"],
          ["开始之前", "没有批准步骤", "以卡片显示脚本、使用的配置文件和上限。未经允许不会运行"],
          ["结果", "子会话的答复返回给父会话；较长答复的其余部分用 `read_result` 读取", "脚本结束时，其返回值以消息形式送达父会话"],
          ["界面", "在侧边栏中列在父会话下方", "列在父会话下方；Superweave 标签页显示各阶段和每个会话的状态"],
        ],
        note: "上限来自 docs/workflows.md，今后可能变化。",
      },
    ],
  },
  sessions: {
    hero: shot("zh-CN", "panes"),
    sections: [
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
          ["⌘W", "关闭标签页"],
          ["⇧⇥", "依次切换模式"],
        ],
        note: "在 Windows 上，⌘ 换成 Ctrl。快捷键可以在设置中更改。",
      },
    ],
  },
  "git-and-diffs": {
    hero: shot("zh-CN", "git-and-diffs"),
    sections: [
      {
        kind: "steps",
        title: "从 worktree 到合并",
        items: [
          { title: "worktree", body: "每个编码会话都有自己的 git worktree。仓库的初始化脚本会在智能体启动前于登录 shell 中运行（设置 → 仓库）。" },
          { title: "专属端口", body: "每个会话都会分配一个开发服务器端口，以 `PORT` 和 `PLYFOLD_PORT` 传给智能体和初始化脚本，并排的会话不会争用 3000 端口。" },
          { title: "审查", body: "⌘⇧D 打开差异。对行范围添加评论，并作为一次审查请求发送给智能体。" },
          { title: "提交或创建拉取请求", body: "在 Git 窗格中提交、推送、拉取，或用 `gh` 创建拉取请求并跟踪其检查结果。" },
          { title: "合并", body: "合并到原分支，或丢弃更改。在此之前，你自己的检出不会改变。" },
        ],
      },
      { kind: "shot", shot: shot("zh-CN", "git-pane", "Git 窗格：分支、worktree、上游，以及拉取请求及其审查和检查。") },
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
      { kind: "shot", shot: shot("zh-CN", "usage-limits", "标题栏中的用量上限：订阅各时段的剩余额度。") },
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
          "可以在 设置 → 插件 中关闭某个插件的钩子。",
        ],
      },
      {
        kind: "steps",
        title: "安装插件",
        items: [
          { title: "`.plyfold-plugin` 文件", body: "插件以一个文件分发：插件文件夹的 zip。" },
          { title: "打开它", body: "在 设置 → 插件 → 从文件安装 中选择，拖放到窗口上，或在访达或资源管理器中打开。" },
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

export const featureExtras: Record<Locale, Partial<Record<FeatureSlug, FeatureExtra>>> = { en, ja, "zh-CN": zhCN };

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
      { q: "Which systems does it run on?", a: "macOS is the main platform. Windows and Linux builds are previews." },
      { q: "Does it work without a git repository?", a: "Yes. The agent works in the folder itself, without comparisons or the Git pane." },
      { q: "Does Compare split one task across models?", a: "No. Each candidate runs the same prompt on its own, and you pick one of the results." },
    ],
  },
  ja: {
    name: "よくある質問",
    title: "よく聞かれること。",
    lead: "Plyfold がすることとしないことについて、短く答えます。",
    items: [
      { q: "エージェントの料金は？", a: "Plyfold は肩代わりしません。各 CLI のサブスクリプションや API キーの料金が、そのままかかります。" },
      { q: "キーはどこに送られますか？", a: "OS の認証情報ストアに保存され、起動時に環境変数としてエージェントに渡ります。送り先は、プロファイルで設定した接続先と、その使用量の取得先だけです。Plyfold 独自のサーバーはありません。" },
      { q: "CLI は別に必要ですか？", a: "必要です。Plyfold は ACP で各エージェントを動かす画面で、エージェント自体は含みません。Claude Code と Codex は、`npx` で取得する ACP アダプター経由で動きます。" },
      { q: "手元のチェックアウトは変わりますか？", a: "変わりません。各セッションは専用の worktree で作業し、変更がブランチに入るのはマージしたときだけです。" },
      { q: "対応 OS は？", a: "macOS が主です。Windows と Linux はプレビュー版です。" },
      { q: "Git リポジトリでなくても使えますか？", a: "使えます。エージェントはそのフォルダで直接作業し、比較と Git のペインは使えません。" },
      { q: "比較は 1 つの作業を複数のモデルで分担するものですか？", a: "いいえ。各候補が同じ指示を別々に実行し、その結果から 1 つを選びます。" },
    ],
  },
  "zh-CN": {
    name: "常见问题",
    title: "常见问题。",
    lead: "简短说明 Plyfold 做什么、不做什么。",
    items: [
      { q: "智能体的费用怎么算？", a: "Plyfold 不代为支付。各 CLI 的订阅或 API 密钥照常计费。" },
      { q: "密钥会被发送到哪里？", a: "密钥保存在系统的凭据存储中，在启动时以环境变量传给智能体。它们只会发送到配置文件中设置的端点及其用量的读取位置。Plyfold 没有自己的服务器。" },
      { q: "还需要安装 CLI 吗？", a: "需要。Plyfold 是通过 ACP 运行各智能体的界面，不包含智能体本身。Claude Code 和 Codex 通过由 `npx` 获取的 ACP 适配器运行。" },
      { q: "我自己的检出会改变吗？", a: "不会。每个会话都在自己的 worktree 中工作，只有在你合并时更改才会进入你的分支。" },
      { q: "支持哪些系统？", a: "以 macOS 为主。Windows 和 Linux 版本为预览版。" },
      { q: "不是 git 仓库也能用吗？", a: "可以。智能体直接在该文件夹中工作，但没有比较和 Git 窗格。" },
      { q: "比较是把一个任务分给多个模型吗？", a: "不是。每个候选分别运行同一指令，你从结果中选择一个。" },
    ],
  },
};
