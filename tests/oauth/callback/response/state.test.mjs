import callbackStateError from "../../../../src/oauth/callback/response/state.mjs";
test("returns an expired state error", () => {
  const response = { writeHead() {}, end() {} };
  expect(callbackStateError(response)).toBeInstanceOf(Error);
});
