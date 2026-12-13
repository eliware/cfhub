export const log = console;

export default function toJsonOutput(value, printer = log.info.bind(log)) {
  printer(JSON.stringify(value, null, 2));
}

export { default as printTextList } from "./printers/text-list.mjs";
