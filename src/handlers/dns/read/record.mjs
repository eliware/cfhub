export default function displayDnsRecord(result, { outputJson, toJsonOutput, printer }) {
  return outputJson ? toJsonOutput(result) : printer.log(JSON.stringify(result, null, 2));
}
