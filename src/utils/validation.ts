export function validateId(value: string | null): number | null {
  if (!value) return null;
  const num = Number(value);
  return !isNaN(num) && num > 0 ? num : null;
}

export function validateType(value: string | null): "movie" | "tv" | null {
  return value === "movie" || value === "tv" ? value : null;
}
