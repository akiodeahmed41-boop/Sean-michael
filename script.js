const pages = [...document.querySelectorAll("[data-page]")];
const nav = document.querySelector(".site-nav");
const menuToggle = document.querySelector(".menu-toggle");
const themeToggle = document.querySelector(".theme-toggle");
const themeColor = document.querySelector('meta[name="theme-color"]');
const navLinks = [...document.querySelectorAll("[data-nav]")];
const album = document.querySelector(".album-grid");
const albumPrevious = document.querySelector(".album-previous");
const albumNext = document.querySelector(".album-next");
const albumStatus = document.querySelector(".album-status");
const validPages = new Set(pages.map((page) => page.dataset.page));

function updateAlbumControls() {
  if (!album) return;

  const cards = [...album.children];
  const albumBounds = album.getBoundingClientRect();
  const visibleCards = cards
    .map((card, index) => ({ index, bounds: card.getBoundingClientRect() }))
    .filter(({ bounds }) => bounds.right > albumBounds.left && bounds.left < albumBounds.right);

  albumPrevious.disabled = album.scrollLeft <= 1;
  albumNext.disabled = album.scrollLeft >= album.scrollWidth - album.clientWidth - 1;

  if (visibleCards.length > 0) {
    albumStatus.textContent = `${visibleCards[0].index + 1}–${visibleCards[visibleCards.length - 1].index + 1} of ${cards.length}`;
  }
}

function moveAlbum(direction) {
  const cards = [...album.children];
  if (cards.length === 0) return;

  const albumLeft = album.getBoundingClientRect().left;
  const cardOffsets = cards.map((card) => card.getBoundingClientRect().left - albumLeft + album.scrollLeft);
  const cardWidth = cards[0].getBoundingClientRect().width;
  const visibleCount = Math.max(1, Math.round(album.clientWidth / cardWidth));
  const currentIndex = cardOffsets.reduce((closestIndex, offset, index) =>
    Math.abs(offset - album.scrollLeft) < Math.abs(cardOffsets[closestIndex] - album.scrollLeft)
      ? index
      : closestIndex, 0);
  const targetIndex = Math.max(0, Math.min(cards.length - 1, currentIndex + direction * visibleCount));

  album.scrollTo({ left: cardOffsets[targetIndex], behavior: "smooth" });
}

function showPage() {
  const requestedPage = window.location.hash.slice(1);
  const activePage = validPages.has(requestedPage) ? requestedPage : "home";

  pages.forEach((page) => {
    page.hidden = page.dataset.page !== activePage;
  });

  navLinks.forEach((link) => {
    if (link.dataset.nav === activePage) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  nav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "auto" });
  updateAlbumControls();
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  nav.classList.toggle("is-open", !isExpanded);
});

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";
  document.body.dataset.theme = nextTheme;
  const nextAction = nextTheme === "dark" ? "light" : "dark";
  themeToggle.setAttribute("aria-label", `Switch to ${nextAction} theme`);
  themeToggle.setAttribute("title", `Switch to ${nextAction} theme`);
  themeColor.setAttribute("content", "#172b42");
});

nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.focus();
  }
});

window.addEventListener("hashchange", showPage);
albumPrevious.addEventListener("click", () => {
  moveAlbum(-1);
});
albumNext.addEventListener("click", () => {
  moveAlbum(1);
});
album.addEventListener("scroll", updateAlbumControls, { passive: true });
window.addEventListener("resize", updateAlbumControls);
updateAlbumControls();
showPage();
