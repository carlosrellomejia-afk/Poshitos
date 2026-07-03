const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/;

export function serialize(data: unknown): string {
  return JSON.stringify(data);
}

export function deserialize<T>(json: string): T {
  return JSON.parse(json, (_key, value) => {
    if (typeof value === 'string' && ISO_DATE_RE.test(value)) {
      return new Date(value);
    }
    return value;
  });
}
