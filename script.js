const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(item => revealObserver.observe(item));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("cafeForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = data.get("name").trim();
  const phone = data.get("phone").trim();
  const topic = data.get("topic");
  const message = data.get("message") || "No additional message";
  const text = `The Copper Cup Cafe Enquiry%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0ATopic: ${encodeURIComponent(topic)}%0AMessage: ${encodeURIComponent(message)}`;
  // Replace with the cafe's official WhatsApp number before publishing.
  window.open(`https://wa.me/923001234567?text=${text}`, "_blank", "noopener,noreferrer");
});