export default function fitTerminal(text, width = 120) {
  return String(text)
    .split("\n")
    .map((line) => (line.length > width ? `${line.slice(0, Math.max(1, width - 1))}…` : line))
    .join("\n");
}

export { default as styleTerminalText } from "./text/style.mjs";
