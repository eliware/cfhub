export default function tokenVerificationEndpoint(token, accountId) {
  return token.startsWith("cfat_")
    ? `/accounts/${encodeURIComponent(accountId)}/tokens/verify`
    : "/user/tokens/verify";
}

export { default as interpretTokenVerification } from "./response/interpret.mjs";
