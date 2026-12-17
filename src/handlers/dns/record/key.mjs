function sortFields(value) {
  if (Array.isArray(value)) return value.map(sortFields);
  if (!value || typeof value !== "object") return value;
  return Object.fromEntries(
    Object.keys(value)
      .sort()
      .map((key) => [key, sortFields(value[key])]),
  );
}

export default function dnsRecordKey(record) {
  return JSON.stringify({
    type: record.type,
    name: record.name,
    content: record.content,
    ttl: record.ttl,
    proxied: record.proxied,
    priority: record.priority,
    data: sortFields(record.data),
  });
}
