import createOAuthServer from "../server.mjs";
import selectOAuthServerPort from "./port-selection.mjs";

export default function startOAuthServer({ ports, serverFactory = createOAuthServer, bindHost }) {
  return selectOAuthServerPort({ ports, serverFactory, bindHost });
}
