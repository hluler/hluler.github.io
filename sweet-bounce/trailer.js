"use strict";

for (const film of document.querySelectorAll("[data-trailer]")) {
  const trigger = film.querySelector(".watch");
  trigger.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const player = document.createElement("iframe");
    player.src = film.dataset.trailer;
    player.title = trigger.getAttribute("aria-label");
    player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    player.allowFullscreen = true;
    film.replaceChildren(player);
    player.focus();
  });
}
