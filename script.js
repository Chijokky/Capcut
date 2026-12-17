document.getElementById("year").textContent = new Date().getFullYear();

// Keep the order links pointed at the Zickremit WhatsApp number.
document.querySelectorAll('a[href*="wa.me"]').forEach((link) => {
  link.setAttribute("target", "_blank");
  link.setAttribute("rel", "noopener noreferrer");
});
