export default function cloudflareStatus(error) {
  return error?.status || error?.statusCode || error?.response?.status;
}

export { default as formatCloudflareError } from "./errors/format.mjs";
