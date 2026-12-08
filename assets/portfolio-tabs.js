const menu = document.querySelector("[data-portfolio-tabs]");
const tabs = Array.from(menu.querySelectorAll("a"), (link) => ({
  link,
  panel: document.getElementById(link.hash.slice(1)),
}));

function showCurrentPanel() {
  const current = tabs.find(({ link }) => link.hash === window.location.hash)
    ?? tabs.find(({ link }) => link.hash === "#resume");

  for (const tab of tabs) {
    tab.panel.hidden = tab !== current;
    if (tab === current) {
      tab.link.setAttribute("aria-current", "true");
    } else {
      tab.link.removeAttribute("aria-current");
    }
  }
}

window.addEventListener("hashchange", showCurrentPanel);
showCurrentPanel();
