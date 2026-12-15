/** Sticky section pills on the Canine Conservation Research page: sits under the site header and highlights the section in view. */
export function initDogSubnav() {
  const nav = document.querySelector<HTMLElement>("[data-dcr-subnav]");
  if (!nav) return;
  const header = document.querySelector<HTMLElement>(".site-header");
  const root = document.documentElement;
  const setTop = () => {
    const h = header && getComputedStyle(header).position === "sticky" ? header.offsetHeight : 0;
    root.style.setProperty("--dcr-header", h + "px");
    root.style.setProperty("--dcr-offset", h + nav.offsetHeight + 12 + "px");
  };
  setTop();
  window.addEventListener("resize", setTop);
  const pills = Array.from(nav.querySelectorAll<HTMLAnchorElement>("[data-pill]"));
  const track = nav.querySelector<HTMLElement>(".dcr-subnav-track")!;
  const setActive = (id: string) => {
    pills.forEach((p) => {
      const on = p.dataset.pill === id;
      if (on) {
        p.setAttribute("aria-current", "true");
        track.scrollTo({ left: p.offsetLeft - track.clientWidth / 2 + p.clientWidth / 2, behavior: "smooth" });
      } else p.removeAttribute("aria-current");
    });
  };
  const secs = pills.map((p) => document.getElementById(p.dataset.pill || "")).filter((s): s is HTMLElement => !!s);
  const onScroll = () => {
    const line = (parseFloat(getComputedStyle(root).getPropertyValue("--dcr-offset")) || 120) + 20;
    let current = "";
    for (const s of secs) if (s.getBoundingClientRect().top <= line) current = s.id;
    if (current && window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = secs[secs.length - 1].id;
    setActive(current);
  };
  let raf = 0;
  window.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(onScroll); }, { passive: true });
  onScroll();
}
