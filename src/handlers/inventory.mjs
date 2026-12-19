import getAccountId from "./identifiers.mjs";
import requireValue from "./argument-validation.mjs";
import collectZonesInBatches from "./inventory/collect-zones.mjs";
import withPage, { getAllPages } from "../pagination.mjs";
export default async function handleInventory({
  cf,
  action,
  opts,
  outputJson,
  printer,
  toJsonOutput,
  fail,
}) {
  const accountId = getAccountId(opts);
  requireValue(accountId, "Missing --account-id", fail);
  if (action !== "export") {
    fail(`Unknown inventory action: ${action}`);
    return;
  }

  let zonesResponse;
  if (typeof cf.get === "function") {
    const fetchPage = (page) => cf.get(withPage(`/zones?account.id=${accountId}`, page), undefined);
    zonesResponse = await getAllPages(fetchPage, await fetchPage(1), { paginate: true });
  } else {
    zonesResponse = await cf.zones.list({ account: { id: accountId } });
  }
  const zones = Array.isArray(zonesResponse?.result) ? zonesResponse.result : [];
  const inventory = await collectZonesInBatches(cf, zones);
  const result = { accountId, zones: inventory };
  return outputJson ? toJsonOutput(result) : printer.log(JSON.stringify(result, null, 2));
}
