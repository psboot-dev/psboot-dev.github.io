// The menu's keys: arrows move between the machines, Enter opens one.
const entries = [...document.querySelectorAll("#menu .entry")];
document.addEventListener("keydown", (e) => {
  const i = entries.indexOf(document.activeElement);
  const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
  // With no machine picked, up and down scroll the page, and elsewhere on it the arrows are the page's own, as
  // they are the browser's with Alt, Ctrl, Cmd or Shift.
  const none = document.activeElement === document.body && (e.key === "ArrowRight" || e.key === "ArrowLeft");
  if (!step || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || (i < 0 && !none)) return;
  e.preventDefault();
  entries[i < 0 ? (step > 0 ? 0 : entries.length - 1) : (i + step + entries.length) % entries.length].focus();
});
