// The public browser bundle reads only the HTML already present on this page.
import "./fonts";

const toggle = document.querySelector<HTMLButtonElement>("#toggle");
const menu = document.getElementById("nav");
if (toggle && menu) {
  function show(open: boolean) {
    toggle!.setAttribute("aria-expanded", String(open));
    menu!.classList.toggle("hidden", !open);
    menu!.classList.toggle("flex", open);
    toggle!.setAttribute("aria-label", open ? "Menüyü kapat" : "Menü");
  }
  toggle.onclick = () => show(toggle.getAttribute("aria-expanded") !== "true");
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      show(false);
      toggle.focus();
    }
  });
}

const input = document.querySelector<HTMLInputElement>("#faq-query");
const count = document.getElementById("faq-results");
if (input && count) {
  const rows = Array.from(document.querySelectorAll<HTMLElement>(".faq-results-list details"));
  const normalize = (s: string) => s.toLocaleLowerCase("tr-TR").replace(/ı/g,"i")
    .normalize("NFD").replace(/[\u0300-\u036f]/g,"").trim();
  input.oninput = () => {
    let n = 0;
    for (const row of rows) {
      const text = Array.from(row.children, child => child.textContent).join(" ");
      row.hidden = !normalize(text).includes(normalize(input.value));
      if (!row.hidden) n++;
    }
    count.textContent = n + " soru bulundu.";
  };
}
function fragment() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target) return;
  if (target instanceof HTMLDetailsElement) target.open = true;
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
  target.scrollIntoView();
}
window.addEventListener("hashchange", fragment);
document.fonts.ready.then(fragment);
