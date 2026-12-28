// ================= ANUNȚURI =================
// Pentru a adăuga un anunț nou, copiați un bloc { ... } și modificați data, titlul și textul.
// Anunțurile se afișează automat în ordinea datei.
const ANUNTURI = [
  {
    data: "2026-12-13",
    titlu: "Sfințirea Paraclisului „Acoperământul Maicii Domnului”",
    text: "Duminică, 13 decembrie 2026, Înaltpreasfințitul Părinte Teofan, Mitropolitul Moldovei și Bucovinei, înconjurat de un sobor de preoți și diaconi, a sfințit Paraclisul parohiei noastre. Mulțumim lui Dumnezeu și tuturor celor care au contribuit la înălțarea acestui sfânt lăcaș!",
    important: false
  },
  {
    data: "2026-12-18",
    titlu: "Apel pentru achitarea datoriei de la fundație",
    text: "Fundația este încheiată, până la cota ±0,00. Datoria rămasă este de 81.734 lei. Vă rugăm ca, împreună, să o achităm, ca apoi să putem intra la zidit, la cărămizi. Se poate dona în cont sau în numerar, prin direcționarea a 3,5% din impozit (Formularul 230), prin contract de sponsorizare sau prin redirecționarea impozitului pe profit (Formularul 177).",
    important: true
  },
  {
    data: "2027-05-25",
    titlu: "Termen pentru Formularul 230",
    text: "Până la 25 mai se poate depune Formularul 230, prin care 3,5% din impozitul pe venit ajunge la parohie, fără niciun cost pentru dumneavoastră."
  },
  {
    data: "2027-10-01",
    titlu: "Hramul parohiei",
    text: "Prăznuirea Acoperământului Maicii Domnului, ocrotitoarea parohiei noastre. Programul slujbei va fi anunțat de părintele paroh."
  }
];
const luni = ["ianuarie","februarie","martie","aprilie","mai","iunie","iulie","august","septembrie","octombrie","noiembrie","decembrie"];
function formatData(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${luni[m - 1]} ${y}`;
}

const list = document.getElementById("news-list");
ANUNTURI.slice()
  .sort((a, b) => (b.important ? 1 : 0) - (a.important ? 1 : 0) || a.data.localeCompare(b.data))
  .forEach(a => {
    const el = document.createElement("article");
    if (a.important) el.className = "news--important";
    el.innerHTML = `<time datetime="${a.data}">${formatData(a.data)}</time><h3></h3><p></p>`;
    el.querySelector("h3").textContent = a.titlu;
    el.querySelector("p").textContent = a.text;
    list.appendChild(el);
  });

// ================= MENIU MOBIL =================
const toggle = document.querySelector(".nav__toggle");
const links = document.querySelector(".nav__links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
links.addEventListener("click", e => {
  if (e.target.tagName === "A") links.classList.remove("open");
});

// ================= COPIERE IBAN =================
document.querySelectorAll(".copy").forEach(btn => {
  btn.addEventListener("click", async () => {
    const text = document.getElementById(btn.dataset.copy).textContent.replace(/\s/g, "");
    try { await navigator.clipboard.writeText(text); btn.textContent = "Copiat ✓"; }
    catch { btn.textContent = "Selectați manual"; }
    setTimeout(() => (btn.textContent = "Copiază"), 2000);
  });
});

// ================= LIGHTBOX (galerie + istoric) =================
const lb = document.querySelector(".lightbox");
const lbImg = lb.querySelector("img");
const lbCap = lb.querySelector("figcaption");
let group = [], idx = 0;

function show(i) {
  idx = (i + group.length) % group.length;
  const a = group[idx];
  lbImg.src = a.href;
  lbImg.alt = lbCap.textContent = a.querySelector("img").alt;
}
document.querySelectorAll(".gallery a, .strip a, a.project__img").forEach(a => {
  a.addEventListener("click", e => {
    e.preventDefault();
    group = [...a.parentElement.querySelectorAll("a")];
    show(group.indexOf(a));
    lb.hidden = false;
  });
});
lb.querySelector(".lightbox__prev").addEventListener("click", e => { e.stopPropagation(); show(idx - 1); });
lb.querySelector(".lightbox__next").addEventListener("click", e => { e.stopPropagation(); show(idx + 1); });
lb.addEventListener("click", e => { if (e.target === lb || e.target.classList.contains("lightbox__close")) lb.hidden = true; });
document.addEventListener("keydown", e => {
  if (lb.hidden) return;
  if (e.key === "Escape") lb.hidden = true;
  if (e.key === "ArrowLeft") show(idx - 1);
  if (e.key === "ArrowRight") show(idx + 1);
});

// ================= ANIMAȚII LA DERULARE =================
document.querySelectorAll(".section h2, .card, .timeline__item, .history__item, .gallery a, .donate__card, .project, .news article")
  .forEach(el => el.classList.add("reveal"));
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } });
}, { threshold: 0.08 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();
