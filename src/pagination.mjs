export default function withPage(path, page) {
  const url = new URL(path, "https://cfhub.invalid");
  url.searchParams.set("page", String(page));
  if (!url.searchParams.has("per_page")) url.searchParams.set("per_page", "100");
  return `${url.pathname}${url.search}${url.hash}`;
}

export { default as getAllPages } from "./pagination/all.mjs";
