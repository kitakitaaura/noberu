/* The staging site (staging.noberu.pages.dev) is the private test copy of
 * noberu. It names itself "staging noberu" and goes green (theme.css,
 * data-site="staging") so it is never mistaken for the real site. Decided by
 * hostname, so one build serves both. localhost with ?staging previews it. */
(() => {
  const local = location.hostname === "localhost" || location.hostname === "127.0.0.1";
  if (location.hostname !== "staging.noberu.pages.dev" &&
      !(local && new URLSearchParams(location.search).has("staging"))) return;

  const NAME = "staging noberu";
  document.documentElement.dataset.site = "staging";

  document.addEventListener("DOMContentLoaded", () => {
    document.title = NAME;
    for (const el of document.querySelectorAll(".wordmark-name, #mobile-block .logo-box")) {
      el.textContent = NAME;
    }
    const appName = document.querySelector('meta[name="apple-mobile-web-app-title"]');
    if (appName) appName.content = NAME;
    const manifest = document.querySelector('link[rel="manifest"]');
    if (manifest) manifest.href = "manifest-staging.webmanifest";
  });
})();
