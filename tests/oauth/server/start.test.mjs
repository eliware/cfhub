import startOAuthServer from "../../../src/oauth/server/start.mjs";

test("rejects when no OAuth server ports are available", async () => {
  await expect(startOAuthServer({ ports: [] })).rejects.toThrow();
});
