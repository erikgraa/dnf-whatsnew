// "New since your last visit". Remembers, in this browser only (localStorage, no cookies, nothing sent
// anywhere), which releases a visitor has seen. A release counts as seen once its slides have been on
// screen for a moment, or after "Mark all as seen". On the first visit everything counts as seen, so
// only releases added to the site later show up as new. Tracking releases rather than a last-visit date
// also catches releases added to the site after their release date.
//
// Ids are "<data key>/<version>", e.g. "rhel10/10.1". Changes fire a "seenchange" event on window.
(() => {
  const KEY = "dnf-whatsnew-seen";
  const D = window.DATA;
  const ALL = ["rhel10", "rhel", "rhel8", "ocp", "ocpv"].flatMap(k => (D[k] || []).map(r => `${k}/${r.version}`));

  let store = null;
  try { store = window.localStorage; store.getItem(KEY); } catch (e) { store = null; }

  const read = () => {
    try { const v = JSON.parse(store.getItem(KEY)); return Array.isArray(v) ? v : null; } catch (e) { return null; }
  };
  const save = () => { try { store.setItem(KEY, JSON.stringify([...seen])); } catch (e) { /* full or blocked: markers just won't persist */ } };

  // Without storage, treat everything as seen: no markers rather than markers that never clear.
  let seen = new Set(store ? read() || ALL : ALL);
  if (store && !read()) save(); // first visit

  const changed = () => window.dispatchEvent(new Event("seenchange"));

  window.Seen = {
    enabled: !!store,
    isNew: id => !seen.has(id),
    // New releases among the given data keys (default: all), oldest first as in the data.
    listNew: (keys = null) => ALL.filter(id => !seen.has(id) && (!keys || keys.includes(id.split("/")[0]))),
    mark(id) {
      if (seen.has(id)) return;
      seen.add(id); save(); changed();
    },
    markAll(keys = null) {
      const ids = window.Seen.listNew(keys);
      if (!ids.length) return;
      ids.forEach(id => seen.add(id)); save(); changed();
    },
  };

  // Another tab marked something as seen: pick it up.
  window.addEventListener("storage", e => {
    if (e.key !== KEY) return;
    seen = new Set(read() || ALL); changed();
  });
})();
