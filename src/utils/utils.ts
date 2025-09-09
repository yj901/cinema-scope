export const makeImagePath = (path: string | null, format?: string) => {
  if (!path) return undefined;
  return `https://image.tmdb.org/t/p/${format ? format : "original"}/${path}`;
};
