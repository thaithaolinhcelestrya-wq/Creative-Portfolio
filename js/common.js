/* Shared: page fade-in, fade-out on internal links. */
(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  window.goTo = function (href, delay) {
    document.body.classList.add("leaving");
    setTimeout(() => { location.href = href; }, reduce ? 0 : (delay ?? 520));
  };

  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-go]");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
    e.preventDefault();
    goTo(a.getAttribute("href"));
  });

  const ready = () => requestAnimationFrame(() => document.body.classList.add("ready"));
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready);
  else ready();

  // Coming back with the browser's back button: un-fade.
  addEventListener("pageshow", (e) => {
    if (e.persisted) {
      document.body.classList.remove("leaving");
      document.body.classList.add("ready");
      window.dispatchEvent(new Event("page-restored"));
    }
  });
})();
