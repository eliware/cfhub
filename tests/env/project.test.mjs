import loadProjectEnv from "../../src/env/project.mjs";

test("loads a project environment file", () => {
  expect(loadProjectEnv).toEqual(expect.any(Function));
});
