import printTextList from "../../../src/output/printers/text-list.mjs";

test("prints formatted list values", () => {
  const output = [];
  printTextList(
    ["zone"],
    (value) => value.toUpperCase(),
    (value) => output.push(value),
  );
  expect(output).toEqual(["ZONE"]);
});
