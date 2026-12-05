// Only accept explicitly configured HTTPS public application destinations.
function publicApplicationUrl(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password) return null;
    // Staff-only Apps Script intake and Google Forms editor links must not be published.
    if (url.hostname === "script.google.com" || /\/edit(?:\/|$)/.test(url.pathname)) return null;
    return url.href;
  } catch { return null; }
}
