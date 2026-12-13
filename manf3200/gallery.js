const viewer = document.querySelector("dialog");
const preview = viewer.querySelector("img");
viewer.addEventListener("click", event => {
  if (event.target === viewer) viewer.close();
});

for (const gallery of document.querySelectorAll(".gallery")) {
  const title = gallery.closest("article").querySelector("h2").textContent;
  const slides = [...gallery.querySelectorAll("a")];
  let index = 0;
  const controls = document.createElement("div");
  controls.className = "controls";
  controls.innerHTML = '<p aria-live="polite"></p><span></span><button>←</button><button>→</button>';
  gallery.append(controls);
  const [caption, count, previous, next] = controls.children;
  previous.setAttribute("aria-label", "Previous image for " + title);
  next.setAttribute("aria-label", "Next image for " + title);

  function show(step) {
    slides[index].hidden = true;
    index = (index + step + slides.length) % slides.length;
    slides[index].hidden = false;
    caption.textContent = slides[index].dataset.caption;
    count.textContent = (index + 1) + " / " + slides.length;
  }

  previous.addEventListener("click", () => show(-1));
  next.addEventListener("click", () => show(1));
  show(0);
  for (const slide of slides) {
    if (!viewer.showModal) continue;
    slide.setAttribute("aria-haspopup", "dialog");
    slide.setAttribute("aria-label", "Enlarge image of " + slide.querySelector("img").alt);
    slide.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      preview.src = slide.href;
      preview.alt = slide.querySelector("img").alt;
      viewer.querySelector("p").textContent = slide.dataset.caption;
      viewer.showModal();
    });
  }
}
