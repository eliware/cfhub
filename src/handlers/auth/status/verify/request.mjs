import tokenVerificationEndpoint, { interpretTokenVerification } from "./response.mjs";
export default async function requestTokenVerification({ token, accountId, cf }) {
  const result = await cf.get(tokenVerificationEndpoint(token, accountId));
  return interpretTokenVerification(result);
}
