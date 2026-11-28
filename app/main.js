// NusaStat — router hash dan boot.
// Satu-satunya berkas yang dimuat index.html; ia memanggil perender halaman
// dari views.js dan mengikat kontrol tiap halaman setelah dipasang.

import { renderHome, renderPenduduk, bindPenduduk, renderEkonomi, bindEkonomi, renderSejahtera, renderMetodologi, bindMetodologi } from "./views.js";

const ROUTES = {
  "/": { render: renderHome, bind: null, label: "Beranda" },
  "/penduduk": { render: renderPenduduk, bind: bindPenduduk, label: "Penduduk" },
  "/ekonomi": { render: renderEkonomi, bind: bindEkonomi, label: "Ekonomi" },
  "/kesejahteraan": { render: renderSejahtera, bind: null, label: "Kesejahteraan" },
  "/metodologi": { render: renderMetodologi, bind: bindMetodologi, label: "Metodologi" },
};

const app = document.getElementById("app");

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, "") || "/";
  return ROUTES[hash] ? hash : "/";
}

function render() {
  const route = currentRoute();
  const page = ROUTES[route];
  app.innerHTML = page.render();
  document.querySelectorAll(".nav-link").forEach((a) => {
    const on = a.getAttribute("href") === "#" + route;
    a.classList.toggle("active", on);
    if (on) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  document.title = `${page.label} — NusaStat · Statistik Indonesia`;
  if (page.bind) page.bind();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();
