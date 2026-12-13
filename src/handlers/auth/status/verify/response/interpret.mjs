export default function interpretTokenVerification(result) {
  const status = result?.result?.status || "unknown";
  return { verified: status === "active", status };
}
