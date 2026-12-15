/** Sticky topic pills on bird pages: keeps the pills under the site header and highlights the section in view. */
export function initSubnav() {
  const nav = document.querySelector<HTMLElement>("[data-bio-subnav]");
  if (!nav) return;
  const header = document.querySelector<HTMLElement>(".site-header");
  const setTop = () => {
    const h = header && getComputedStyle(header).position === "sticky" ? header.offsetHeight : 0;
    document.documentElement.style.setProperty("--bio-header", h + "px");
    document.documentElement.style.setProperty("--bio-offset", h + nav.offsetHeight + 12 + "px");
  };
  setTop();
  window.addEventListener("resize", setTop);
  const pills = Array.from(nav.querySelectorAll<HTMLAnchorElement>("[data-pill]"));
  const track = nav.querySelector<HTMLElement>(".bio-subnav-track")!;
  const setActive = (id: string) => {
    pills.forEach((p) => {
      const on = p.dataset.pill === id;
      if (on) p.setAttribute("aria-current", "true");
      else p.removeAttribute("aria-current");
      if (on) {
        const l = p.offsetLeft - track.clientWidth / 2 + p.clientWidth / 2;
        track.scrollTo({ left: l, behavior: "smooth" });
      }
    });
  };
  const secs = pills.map((p) => document.getElementById(p.dataset.pill || "")).filter((s): s is HTMLElement => !!s);
  const onScroll = () => {
    const line = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--bio-offset")) || 120) + 20;
    let current = secs[0]?.id ?? "";
    for (const s of secs) if (s.getBoundingClientRect().top <= line) current = s.id;
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = secs[secs.length - 1].id;
    setActive(current);
  };
  let raf = 0;
  window.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(onScroll); }, { passive: true });
  onScroll();
}
