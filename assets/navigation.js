const menu = document.querySelector(".menu");
const navigation = document.querySelector("#site-nav");
const compact = window.matchMedia("(max-width: 60rem)");

function setExpanded(expanded) {
  menu.setAttribute("aria-expanded", String(expanded));
  navigation.hidden = compact.matches && !expanded;
}

function syncMenu() {
  menu.hidden = !compact.matches;
  setExpanded(false);
}

menu.addEventListener("click", () => {
  setExpanded(menu.getAttribute("aria-expanded") === "false");
});

navigation.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (compact.matches && link) {
    setExpanded(false);
    if (link.pathname === location.pathname) {
      const section = document.getElementById(link.hash.slice(1));
      section?.setAttribute("tabindex", "-1");
      section?.focus({ preventScroll: true });
    }
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setExpanded(false);
    menu.focus();
  }
});

compact.addEventListener("change", syncMenu);
syncMenu();
