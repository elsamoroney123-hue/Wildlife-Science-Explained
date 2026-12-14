// Click a photo card inside an article to see it large, with its credit.
const dialog = document.querySelector<HTMLDialogElement>("[data-sec-lightbox]");

if (dialog) {
  const img = dialog.querySelector<HTMLImageElement>("[data-sec-lb-img]")!;
  const caption = dialog.querySelector<HTMLElement>("[data-sec-lb-caption]")!;

  for (const button of document.querySelectorAll<HTMLButtonElement>(".sec-fig-btn")) {
    button.addEventListener("click", () => {
      img.src = button.dataset.lbSrc ?? "";
      img.alt = button.dataset.lbAlt ?? "";
      const figcaption = button.closest("figure")?.querySelector("figcaption");
      caption.innerHTML = figcaption?.innerHTML ?? "";
      dialog.showModal();
    });
  }

  dialog.querySelector("[data-sec-close]")?.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}
