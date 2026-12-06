// Redirects for ocpv.html (old address) and the share pages in r/, kept out of inline scripts so the
// container's Content-Security-Policy can be script-src 'self'. The target comes from data-to; with
// data-keep-hash the current #fragment is kept, falling back to data-hash.
(() => {
  const s = document.currentScript;
  if (!s || !s.dataset.to) return;
  const hash = s.hasAttribute("data-keep-hash") ? location.hash || s.dataset.hash || "" : "";
  location.replace(s.dataset.to + hash);
})();
