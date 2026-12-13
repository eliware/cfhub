import { log } from "../printers.mjs";
import renderTable from "../table.mjs";

export default function printTable(headers, rows, printer = log.info.bind(log)) {
  printer(renderTable(headers, rows));
}
