document.getElementById("year").textContent = new Date().getFullYear();

// Keep the order links pointed at the Zickremit WhatsApp number.
document.querySelectorAll('a[href*="wa.me"]').forEach((link) => {
  link.setAttribute("target", "_blank");
  link.setAttribute("rel", "noopener noreferrer");
});

document.querySelectorAll(".carousel-arrow").forEach((button) => {
  button.addEventListener("click", () => {
    const track = document.getElementById(button.dataset.target);
    if (!track) return;
    const card = track.querySelector(".proof-card");
    const distance = card ? card.getBoundingClientRect().width + 18 : track.clientWidth;
    track.scrollBy({ left: button.classList.contains("next") ? distance : -distance, behavior: "smooth" });
  });
});
