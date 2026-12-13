import interpretTokenVerification from "../../../../../../src/handlers/auth/status/verify/response/interpret.mjs";

test("marks an active token as verified", () => {
  expect(interpretTokenVerification({ result: { status: "active" } })).toEqual({
    verified: true,
    status: "active",
  });
});
