import printTable from "../../../src/output/table/print.mjs";

test("prints a formatted table", () => {
  const output = [];
  printTable(["NAME"], [["zone"]], (text) => output.push(text));
  expect(output).toEqual(["NAME\n----\nzone"]);
});
