const DEFAULT_PAGE_SIZE = 100;
const MAX_PAGE_SIZE = 500;

export default function resolvePageSize(value, paginate, fail) {
  if (value === undefined) return paginate ? DEFAULT_PAGE_SIZE : undefined;
  const pageSize = Number(value);
  if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > MAX_PAGE_SIZE) {
    fail("--per-page must be an integer from 1 to 500");
    return null;
  }
  return pageSize;
}
