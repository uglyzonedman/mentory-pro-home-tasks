const FALLBACK = "/catalog";
const BASE = "http://localhost";

// Пропускает только локальный путь вида /catalog?category=frontend.
// Обратный слэш браузер читает как «/», а табы и переносы строк вырезает,
// поэтому «/\evil.com» и «/<tab>/evil.com» тоже увели бы на чужой сайт.
export const getSafeReturnTo = (returnTo: string | null) => {
  if (
    !returnTo?.startsWith("/") ||
    returnTo.includes("//") ||
    /[\\\u0000-\u001f\u007f]/.test(returnTo) ||
    !URL.canParse(returnTo, BASE)
  ) {
    return FALLBACK;
  }

  const url = new URL(returnTo, BASE);
  return url.origin === BASE ? url.pathname + url.search + url.hash : FALLBACK;
};
