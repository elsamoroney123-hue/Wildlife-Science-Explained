interface Photo {
  src: string;
  width: number;
  height: number;
  caption: string;
  alt: string;
  artist: string;
  licence: string;
  licenceUrl: string;
  source: string;
  id: { name: string; sci?: string; status?: { label: string; source: string; url: string }; iucn?: { url: string; verified: boolean }; bird?: { merlinUrl: string; ebirdUrl: string; ebirdName: string }; where: string; note: string };
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);

function creditHtml(p: Photo): string {
  const lic = p.licenceUrl
    ? `<a href="${esc(p.licenceUrl)}" rel="noopener license" target="_blank">${esc(p.licence)}</a>`
    : esc(p.licence);
  return `Photo: <a href="${esc(p.source)}" rel="noopener" target="_blank">${esc(p.artist)}</a>, ${lic}, Wikimedia Commons`;
}

export function initFieldDeck(root: HTMLElement): void {
  const photos = JSON.parse(root.dataset.photos ?? "[]") as Photo[];
  if (!photos.length) return;
  const q = <T extends Element>(sel: string) => root.querySelector<T>(sel);
  const main = q<HTMLImageElement>("[data-main]");
  const count = q<HTMLElement>("[data-count]");
  const caption = q<HTMLElement>("[data-caption]");
  const credit = q<HTMLElement>("[data-credit]");
  const photoBtn = q<HTMLButtonElement>(".deck-photo");
  const thumbs = [...root.querySelectorAll<HTMLButtonElement>("[data-thumb]")];
  const flip = q<HTMLButtonElement>("[data-flip]");
  const card = q<HTMLElement>("[data-idcard]");
  const dialog = q<HTMLDialogElement>("[data-lightbox]");
  const lbImg = q<HTMLImageElement>("[data-lb-img]");
  const lbCap = q<HTMLElement>("[data-lb-caption]");
  const lbCredit = q<HTMLElement>("[data-lb-credit]");
  let index = 0;

  const setText = (sel: string, text: string) => {
    const el = q<HTMLElement>(sel);
    if (el) el.textContent = text;
  };

  function show(i: number): void {
    index = (i + photos.length) % photos.length;
    const p = photos[index];
    if (!p) return;
    if (main) {
      main.classList.remove("is-in");
      main.src = p.src;
      main.alt = p.alt;
      main.width = p.width;
      main.height = p.height;
      requestAnimationFrame(() => main.classList.add("is-in"));
    }
    if (count) count.textContent = `${index + 1} / ${photos.length}`;
    if (caption) caption.textContent = p.caption;
    if (credit) credit.innerHTML = creditHtml(p);
    photoBtn?.setAttribute("aria-label", `Expand photo: ${p.caption}`);
    thumbs.forEach((t, k) => t.setAttribute("aria-pressed", k === index ? "true" : "false"));
    setText("[data-id-name]", p.id.name);
    setText("[data-id-sci]", p.id.sci ?? "");
    setText("[data-id-where]", p.id.where);
    setText("[data-id-note]", p.id.note);
    const row = q<HTMLElement>("[data-id-status-row]");
    if (row) row.hidden = !p.id.status;
    const st = q<HTMLAnchorElement>("[data-id-status]");
    if (st && p.id.status) {
      st.textContent = p.id.status.label;
      st.href = p.id.status.url;
    }
    setText("[data-id-src]", p.id.status?.source ?? "");
    const iucnRow = q<HTMLElement>("[data-id-iucn-row]");
    if (iucnRow) iucnRow.hidden = !p.id.iucn;
    const iucn = q<HTMLAnchorElement>("[data-id-iucn]");
    if (iucn && p.id.iucn) iucn.href = p.id.iucn.url;
    const merlin = q<HTMLAnchorElement>("[data-merlin]");
    if (merlin) {
      merlin.hidden = !p.id.bird;
      if (p.id.bird) merlin.href = p.id.bird.merlinUrl;
    }
    setText("[data-merlin-name]", p.id.bird?.ebirdName ?? "");
    const birdRow = q<HTMLElement>("[data-id-bird-row]");
    if (birdRow) birdRow.hidden = !p.id.bird;
    const idMerlin = q<HTMLAnchorElement>("[data-id-merlin]");
    if (idMerlin && p.id.bird) idMerlin.href = p.id.bird.merlinUrl;
    const idEbird = q<HTMLAnchorElement>("[data-id-ebird]");
    if (idEbird && p.id.bird) idEbird.href = p.id.bird.ebirdUrl;
    setText("[data-id-iucn-label]", p.id.iucn?.verified === false ? "Search the IUCN Red List" : "View on IUCN Red List");
    root.querySelectorAll<HTMLElement>("[data-id-call]").forEach((el) => {
      const match = el.dataset.sci === (p.id.sci ?? "");
      el.hidden = !match;
      if (!match) el.querySelector<HTMLAudioElement>("audio")?.pause();
    });
    if (lbImg) {
      lbImg.src = p.src;
      lbImg.alt = p.alt;
    }
    if (lbCap) lbCap.textContent = p.caption;
    if (lbCredit) lbCredit.innerHTML = creditHtml(p);
  }

  function open(): void {
    if (!dialog) return;
    show(index);
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  function close(): void {
    if (!dialog) return;
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }

  root.querySelectorAll<HTMLElement>("[data-prev]").forEach((b) => b.addEventListener("click", () => show(index - 1)));
  root.querySelectorAll<HTMLElement>("[data-next]").forEach((b) => b.addEventListener("click", () => show(index + 1)));
  root.querySelectorAll<HTMLElement>(".deck-actions [data-open]").forEach((b) => b.addEventListener("click", open));
  thumbs.forEach((t, k) => t.addEventListener("click", () => show(k)));
  q<HTMLElement>("[data-close]")?.addEventListener("click", close);
  dialog?.addEventListener("click", (e) => {
    if (e.target === dialog) close();
  });
  dialog?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });

  // Tap the photo to expand it, swipe it to change photo.
  let startX = 0;
  let startY = 0;
  let tracking = false;
  photoBtn?.addEventListener("pointerdown", (e) => {
    startX = e.clientX;
    startY = e.clientY;
    tracking = true;
  });
  photoBtn?.addEventListener("pointerup", (e) => {
    if (!tracking) return;
    tracking = false;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(index + (dx < 0 ? 1 : -1));
    else if (Math.abs(dx) < 10 && Math.abs(dy) < 10) open();
  });
  photoBtn?.addEventListener("pointercancel", () => (tracking = false));
  photoBtn?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      open();
    }
  });

  flip?.addEventListener("click", () => {
    if (!card) return;
    const willOpen = card.hidden;
    card.hidden = !willOpen;
    flip.setAttribute("aria-expanded", String(willOpen));
    flip.textContent = willOpen ? "Hide Field ID" : "Field ID card";
  });

  main?.classList.add("is-in");
}
