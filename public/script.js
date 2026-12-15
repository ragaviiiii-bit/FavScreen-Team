const scrollButtons = document.querySelectorAll("[data-scroll]");

scrollButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const track = document.getElementById(button.dataset.scroll);
    if (!track) return;
    const direction = Number(button.dataset.direction);
    track.scrollBy({ left: direction * Math.min(track.clientWidth * 0.75, 520), behavior: "smooth" });
  });
});

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

navToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

const modal = document.getElementById("trailerModal");
const openTrailer = document.querySelector("[data-trailer]");
const closeModal = document.querySelector(".modal-close");

openTrailer?.addEventListener("click", () => {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
});

closeModal?.addEventListener("click", () => closeTrailer());
modal?.addEventListener("click", (event) => {
  if (event.target === modal) closeTrailer();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeTrailer();
});

function closeTrailer() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

const toast = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

document.querySelectorAll(".primary-btn, .try-free, .collection-btn").forEach((button) => {
  button.addEventListener("click", () => showToast("Your free week is ready to start"));
});

document.querySelector(".signin")?.addEventListener("click", () => showToast("Sign in coming soon"));

const searchInput = document.getElementById("searchInput");
searchInput?.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    const term = searchInput.value.trim();
    showToast(term ? `Searching for "${term}"` : "Type a title to search");
  }
});

document.querySelector(".back-top")?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.querySelectorAll(".premiere-card, .movie-card, .rank-card, .featured-mini").forEach((card) => {
  card.addEventListener("click", () => showToast("Opening movie details"));
});
