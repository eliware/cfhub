import sendOAuthCallbackFailure from "../response.mjs";

export default function callbackStateError(response) {
  sendOAuthCallbackFailure(response, {
    title: "Authorization request expired",
    detail: "This callback does not match the current login request. Start a new login from cfhub.",
  });
  return new Error(
    "OAuth login expired or is open in a different browser. Run `cfhub auth login` with the latest URL.",
  );
}
