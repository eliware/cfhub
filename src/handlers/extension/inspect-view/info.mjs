export default function outputExtensionInfo({ manifest, outputJson, toJsonOutput, printer }) {
  return outputJson
    ? toJsonOutput(manifest)
    : printer.log(
        `${manifest.name} ${manifest.version}\n${manifest.description || "(no description)"}`,
      );
}
