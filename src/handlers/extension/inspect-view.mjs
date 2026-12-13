import { printTable } from "../../output/table.mjs";

export default function outputExtensionList({ manifests, outputJson, toJsonOutput, printer }) {
  return outputJson
    ? toJsonOutput(manifests)
    : printTable(
        ["NAME", "VERSION"],
        manifests.map((manifest) => [manifest.name, manifest.version]),
        printer.log,
      );
}

export { default as outputExtensionInfo } from "./inspect-view/info.mjs";
