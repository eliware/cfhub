import commandNames from "./catalog.mjs";
const resourceNames = Object.keys(commandNames);
function distance(left, right) {
  const row = [...Array(right.length + 1).keys()];
  for (let i = 1; i <= left.length; i += 1) {
    let diagonal = row[0];
    row[0] = i;
    for (let j = 1; j <= right.length; j += 1) {
      const previous = row[j];
      row[j] =
        left[i - 1] === right[j - 1]
          ? diagonal
          : Math.min(row[j] + 1, row[j - 1] + 1, diagonal + 1);
      diagonal = previous;
    }
  }
  return row[right.length];
}
export default function suggestCommand(resource, action) {
  const candidates = resource === "resource" ? resourceNames : commandNames[resource] || [];
  const suggestion = candidates
    .map((candidate) => ({ candidate, score: distance(action, candidate) }))
    .sort((left, right) => left.score - right.score)[0];
  return suggestion && suggestion.score <= Math.max(1, Math.floor(action.length / 3))
    ? suggestion.candidate
    : null;
}
