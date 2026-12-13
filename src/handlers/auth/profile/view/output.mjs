import { printTable } from "../../../../output/table.mjs";
import projectAuthProfiles from "../view.mjs";

export default function outputAuthProfiles({ data, resource, outputJson, toJsonOutput, printer }) {
  const profiles = projectAuthProfiles(data, resource);
  return outputJson
    ? toJsonOutput(profiles)
    : printTable(
        ["ACTIVE", "NAME", "AUTH METHOD"],
        profiles.map((profile) => [profile.active ? "*" : "", profile.name, profile.authMethod]),
        printer.log,
      );
}
