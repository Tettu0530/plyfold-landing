import claudeLogo from "../assets/agents/claude.svg";
import codexLogo from "../assets/agents/codex.svg";
import opencodeLogo from "../assets/agents/opencode.svg";

/** The four built-in agents as menu rows. `logo: null` is Antigravity, drawn inline (AntigravityMark). */
export function agentLinks(adapter: string, registry: string) {
  return [
    { id: "claude-code", name: "Claude Code", how: adapter, logo: claudeLogo },
    { id: "codex", name: "Codex", how: adapter, logo: codexLogo },
    { id: "opencode", name: "OpenCode", how: "opencode acp", logo: opencodeLogo },
    { id: "antigravity", name: "Antigravity", how: registry, logo: null as string | null },
  ];
}
