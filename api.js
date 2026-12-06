// Copy buttons for the API examples on api.html. Falls back to selecting the command when the
// clipboard isn't available (plain-HTTP origins) or refuses.
document.addEventListener("click", e => {
  const b = e.target.closest(".api-copy");
  if (!b) return;
  const pre = b.closest(".api-ex").querySelector("pre");
  const flash = t => { b.textContent = t; setTimeout(() => (b.textContent = "Copy"), 1400); };
  const write = navigator.clipboard?.writeText ? navigator.clipboard.writeText(pre.innerText) : Promise.reject(new Error("no clipboard"));
  write.then(() => flash("Copied ✓"), () => {
    getSelection().selectAllChildren(pre);
    flash(/Mac|iP(hone|ad)/.test(navigator.userAgent) ? "Press ⌘C" : "Press Ctrl+C");
  });
});
