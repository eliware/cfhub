import fitTerminal from "../text.mjs";

const ANSI = { bold: "\u001b[1m", cyan: "\u001b[36m", reset: "\u001b[0m" };

export default function styleTerminalText(text, { color = false, width = 120 } = {}) {
  const fitted = fitTerminal(text, width);
  if (!color || !fitted.includes("\n")) return fitted;
  const [header, ...rest] = fitted.split("\n");
  return `${ANSI.bold}${ANSI.cyan}${header}${ANSI.reset}\n${rest.join("\n")}`;
}
