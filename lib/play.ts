// Words of the two toys on the home page: the race in the hero and the puzzle in "Keep the best of both".
import { jaSpacing } from "./jaSpacing.ts";
import type { AppTheme } from "../components/app.tsx";
import type { Locale } from "./i18n.ts";

export interface PlayText {
  /** The race */
  race: string;
  hint: string;
  drop: string;
  put: string;
  takeOut: string;
  failed: string;
  passed: string;
  merge: string;
  merged: string;
  again: string;
  /** The puzzle */
  puzzle: string;
  fuseHint: string;
  fuseDrop: string;
  pick: string;
  unpick: string;
  newCandidate: string;
  /** After a file name */
  conflict: string;
  create: string;
  created: string;
  /** Asking another agent */
  askSteps: string[];
  /** The big job: the tasks of the Ultra Workflow, and where a workflow's result goes */
  flowTasks: string[];
  flowBack: string;
  /** The app's themes, by its own names */
  themes: Record<AppTheme, string>;
  themesLabel: string;
  /** The phone's screens on /features/remote, and the computer's side of pairing */
  phonesLabel: string;
  phones: string[];
  pairing: string;
}

const en: PlayText = {
  race: "Race the agents on one task",
  hint: "Go on, grab one and throw it in",
  drop: "Try dropping one here",
  put: "Put {a} on the task",
  takeOut: "Take {a} off the task",
  failed: "1 failed",
  passed: "Passed",
  merge: "Merge",
  merged: "Merged into main",
  again: "Try another race",
  puzzle: "Combine two candidates",
  fuseHint: "Try grabbing the pieces you want",
  fuseDrop: "Stack them here",
  pick: "Take {f} from {a}",
  unpick: "Put back {f} from {a}",
  newCandidate: "Candidate 3",
  conflict: " conflicts",
  create: "Create candidate 3",
  created: "Candidate 3 is ready to test",
  askSteps: ["Call one with @", "It works in its own session", "The answer comes back", "Carry on"],
  flowTasks: ["Survey every screen", "Fix keyboard access", "Fix labels and contrast", "Fix the focus order", "Merge into one branch"],
  flowBack: "The result goes back to the session that asked.",
  themes: {"dark": "Dark", "black": "Black", "midnight": "Midnight", "espresso": "Espresso", "neon": "Neon", "retro": "Retro", "lagoon": "Lagoon", "light": "Light", "paper": "Paper", "bubblegum": "Bubblegum", "citrus": "Citrus"},
  themesLabel: "Theme",
  phonesLabel: "Screens on the phone",
  phones: ["Every session", "The conversation", "The changes"],
  pairing: "Plyfold Remote on the computer while a phone is being added: the QR code, the 6-digit code and the devices",
};

const ja: PlayText = {
  race: "同じ課題でエージェントを競わせる",
  hint: "つかんで、放り込んでみよう",
  drop: "ここに放り込んでみよう",
  put: "{a} を参加させる",
  takeOut: "{a} を外す",
  failed: "1 件失敗",
  passed: "成功",
  merge: "マージ",
  merged: "main にマージしました",
  again: "もう一度競わせてみる",
  puzzle: "2 つの候補を組み合わせる",
  fuseHint: "欲しい変更をつかんで、真ん中に重ねてみよう",
  fuseDrop: "ここに重ねてみよう",
  pick: "{a} の {f} を取り込む",
  unpick: "{a} の {f} を戻す",
  newCandidate: "候補 3",
  conflict: "が衝突しています",
  create: "候補 3 を作成",
  created: "候補 3 ができました。次はテストです",
  askSteps: ["@ で呼ぶ", "別のセッションで動く", "答えが戻ってくる", "続きを進める"],
  flowTasks: ["全画面を調べる", "キーボード操作を直す", "ラベルとコントラストを直す", "フォーカスの順番を直す", "1 つのブランチにまとめる"],
  flowBack: "結果は、頼んだセッションに届きます。",
  themes: {"dark": "ダーク", "black": "ブラック", "midnight": "ミッドナイト", "espresso": "エスプレッソ", "neon": "ネオン", "retro": "レトロ", "lagoon": "ラグーン", "light": "ライト", "paper": "ペーパー", "bubblegum": "バブルガム", "citrus": "シトラス"},
  themesLabel: "テーマ",
  phonesLabel: "スマホの画面",
  phones: ["セッションの一覧", "会話", "変更と差分"],
  pairing: "スマホを登録しているときの、パソコンの「Plyfold Remote」の画面。QR コード、6 桁のコード、登録した端末の一覧",
};

const zhCN: PlayText = {
  race: "让智能体在同一个任务上比赛",
  hint: "抓一个，扔进去试试",
  drop: "扔到这里试试",
  put: "让 {a} 参赛",
  takeOut: "让 {a} 退出",
  failed: "1 项失败",
  passed: "通过",
  merge: "合并",
  merged: "已合并到 main",
  again: "再比一场",
  puzzle: "组合两个候选",
  fuseHint: "抓住想要的更改，叠到中间试试",
  fuseDrop: "叠在这里",
  pick: "采用 {a} 的 {f}",
  unpick: "放回 {a} 的 {f}",
  newCandidate: "候选 3",
  conflict: " 有冲突",
  create: "创建候选 3",
  created: "候选 3 已就绪，接下来运行测试",
  askSteps: ["用 @ 叫它", "它在自己的会话里工作", "答案回来了", "继续干活"],
  flowTasks: ["检查所有界面", "修复键盘操作", "修复标签和对比度", "修复焦点顺序", "汇总到一个分支"],
  flowBack: "结果会送回发起请求的会话。",
  themes: {"dark": "深色", "black": "纯黑", "midnight": "午夜", "espresso": "浓缩咖啡", "neon": "霓虹", "retro": "复古", "lagoon": "潟湖", "light": "浅色", "paper": "纸张", "bubblegum": "泡泡糖", "citrus": "柑橘"},
  themesLabel: "主题",
  phonesLabel: "手机上的画面",
  phones: ["所有会话", "对话", "更改和差异"],
  pairing: "添加手机时电脑上的 Plyfold Remote 画面：二维码、6 位代码和已配对的设备",
};

export const playText: Record<Locale, PlayText> = { en, ja: jaSpacing(ja), "zh-CN": zhCN };
