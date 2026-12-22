const SITE_NAV_LINKS = [
  {
    href: "/",
    label: "Home",
    current: (file) => file === "" || file === "index.html",
  },
  {
    href: "/work.html",
    label: "Work",
    current: (file) =>
      ["work.html", "ratchetloop.html", "asset-factory.html", "meetup-finder.html", "lean-optimizer.html"].includes(file),
  },
  {
    href: "/methodology.html",
    label: "Method",
    current: (file) => file === "methodology.html",
  },
  {
    href: "/writing.html",
    label: "Field Notes",
    current: (file) =>
      ["writing.html", "when-code-becomes-abundant.html", "autonomous-improvement-rate.html",
       "autonomous-improvement-rate-technical.html", "autonomous-improvement-opportunity-space.html", "qwen38-dgx-spark.html",
       "ipad-voice-development.html"].includes(file),
  },
  {
    href: "/technical-credentials.html",
    label: "Credentials",
    current: (file) => file === "technical-credentials.html",
  },
];

function currentFile() {
  const file = location.pathname.split("/").pop();
  return file ?? "";
}

class SiteNav extends HTMLElement {
  connectedCallback() {
    const file = currentFile();
    const nav = document.createElement("nav");
    nav.className = "site-nav";
    nav.setAttribute("aria-label", "Site");

    for (const link of SITE_NAV_LINKS) {
      const anchor = document.createElement("a");
      anchor.href = link.href;
      anchor.textContent = link.label;
      if (link.current(file)) {
        anchor.setAttribute("aria-current", "page");
      }
      nav.appendChild(anchor);
    }

    this.replaceWith(nav);
  }
}

customElements.define("site-nav", SiteNav);
