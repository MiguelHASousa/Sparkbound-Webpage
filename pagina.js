{
const $ = id => document.getElementById(id);
const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData;

/* Versão e download */
for (const e of document.querySelectorAll("[data-v]")) e.textContent = e.dataset.v.split(".").reduce((v, k) => v[k], VERSAO);
// O Android também se diz Linux, e o iPad diz-se Mac.
const celular = /Android|iPhone|iPad|Mobile/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
const android = /Android/.test(navigator.userAgent);
const passos = so => {
  for (const e of document.querySelectorAll("[data-passos]")) e.hidden = e.dataset.passos !== so;
  for (const e of document.querySelectorAll("[data-ver]")) e.setAttribute("aria-pressed", e.dataset.ver === so);
};
passos(android ? "android" : !celular && /Linux|X11|CrOS/.test(navigator.userAgent) ? "linux" : "windows");
for (const b of document.querySelectorAll("[data-ver]")) b.onclick = () => passos(b.dataset.ver);
for (const b of document.querySelectorAll("[data-so]")) {
  const so = b.dataset.so, { url } = VERSAO[so];
  if (url) b.href = url;
  b.addEventListener("click", ev => {
    const nota = $("nota");
    nota.hidden = false;
    nota.textContent = !url ? "Este instalador ainda não está publicado."
      : so === "android" ? android ? "O download começou. É uma versão de teste: leia os passos desta página antes de instalar." : "Este arquivo é para celulares Android. Abra esta página no celular, ou passe o arquivo para ele."
      : celular ? `Este instalador é para computador.${android ? " No celular, use o botão Android." : " O jogo ainda não roda neste aparelho."}`
      : so === "linux" ? "O download começou. Quando terminar, siga os passos desta página."
      : "O download começou. Se o Windows avisar, siga os passos desta página.";
    if (!url || celular && so !== "android") ev.preventDefault();
    passos(so);
    $("baixar").scrollIntoView();
  });
}

/* Vídeo de fundo */
const fundo = $("fundo"), pausa = $("pausa");
const marcar = () => { pausa.textContent = fundo.paused ? "Rodar vídeo" : "Pausar vídeo"; pausa.setAttribute("aria-pressed", fundo.paused); };
for (const e of ["play", "pause"]) fundo.addEventListener(e, marcar);
pausa.onclick = () => fundo.paused ? fundo.play() : fundo.pause();
// Celulares e ligações lentas recebem o ficheiro menor.
const lento = /2g|3g/.test(navigator.connection?.effectiveType || "");
fundo.src = `midia/abertura-${innerWidth < 700 || lento ? 720 : 1080}.mp4`;
if (calmo) marcar(); else fundo.play().catch(marcar);

/* Trailer */
const cinema = $("cinema"), trailer = $("trailer");
let rodava = false;
$("verTrailer").onclick = () => { rodava = !fundo.paused; fundo.pause(); trailer.src ||= "midia/trailer.mp4"; cinema.showModal(); trailer.play().catch(() => {}); };
$("fechar").onclick = () => cinema.close();
cinema.onclick = e => { if (e.target === cinema) cinema.close(); };
cinema.addEventListener("close", () => { trailer.pause(); if (rodava) fundo.play().catch(() => {}); });

/* Sparks e combinações: as duplas das dez Sparks comuns, tiradas de data/combos do jogo */
const SPARKS = { lumen: "Firelight", pedrin: "Rock", prisma: "Prism", ripple: "Ripple", murmur: "Murmur", cinder: "Cinder", umbra: "Umbra", zephyr: "Zephyr", boreal: "Flurry", nova: "Nova" };
const DUPLAS = {
  "boreal prisma": ["Aurora Boreal", "#ff9ad0"], "boreal ripple": ["Inverno Profundo", "#c8ecff"], "cinder murmur": ["Trovão", "#ffd0ff"],
  "cinder pedrin": ["Magma", "#ff7a2e"], "cinder ripple": ["Vapor", "#e8eef5"], "cinder umbra": ["Brasa Fria", "#c08aff"],
  "cinder zephyr": ["Tornado de Brasas", "#ff8a4a"], "lumen murmur": ["Sino de Luz", "#e6c8ff"], "lumen nova": ["Chuva de Estrelas", "#ffe08a"],
  "lumen pedrin": ["Farol de Pedra", "#ffcc73"], "lumen prisma": ["Aurora Prismática", "#a6ffbf"], "lumen ripple": ["Espelho d’Água", "#a8d8ff"],
  "lumen umbra": ["Eclipse", "#ffe6a0"], "murmur ripple": ["Canto das Ondas", "#a79bff"], "murmur zephyr": ["Assobio do Penhasco", "#9fe8b8"],
  "nova umbra": ["Buraco Negro", "#a89be0"], "pedrin prisma": ["Estilhaço de Cristal", "#80bfd9"], "pedrin ripple": ["Maré de Pedra", "#9fadd2"],
  "prisma ripple": ["Arco de Maré", "#5fc0ff"], "prisma umbra": ["Prisma Negro", "#97a5ee"]
};
const par = (a, b) => DUPLAS[[a, b].sort().join(" ")];
let mao = ["lumen", "prisma"];
$("escolha").innerHTML = Object.entries(SPARKS).map(([id, n]) => `<button type="button" id="s-${id}" data-s="${id}"><img src="sparks/${id}.png" alt="" width="256" height="256">${n}</button>`).join("");
function mostrar() {
  const [a, b] = mao, golpe = b && par(a, b);
  for (const [img, s] of [[$("esq"), a], [$("dir"), b]]) s ? img.src = `sparks/${s}.png` : img.removeAttribute("src");
  $("golpe").textContent = golpe ? golpe[0] : a ? "Agora a segunda" : "Escolha uma Spark";
  $("receita").textContent = golpe ? `${SPARKS[a]} e ${SPARKS[b]}` : a ? `${Object.keys(SPARKS).filter(s => par(a, s)).length} Sparks combinam com ${SPARKS[a]}` : "";
  document.querySelector(".palco").style.setProperty("--golpe", golpe ? golpe[1] : "#fff");
  for (const e of $("escolha").children) {
    e.setAttribute("aria-pressed", mao.includes(e.dataset.s));
    e.classList.toggle("fora", !!a && !b && e.dataset.s !== a && !par(a, e.dataset.s));
  }
}
$("escolha").onclick = e => {
  const s = e.target.closest("button")?.dataset.s;
  if (!s) return;
  if (mao.length === 1 && mao[0] === s) mao = [];
  else mao = mao.length === 1 && par(mao[0], s) ? [mao[0], s] : [s];
  mostrar();
};
mostrar();

/* Mundos */
const MUNDOS = [
  ["quartzo", "Gruta de Quartzo", "prisma", "#46d9f0", "Gire os cristais para levar a luz até o cristal apagado."],
  ["safira", "Lago de Safira", "ripple", "#8fabff", "Atravesse a água de nenúfar em nenúfar."],
  ["ametista", "Gruta de Ametista", "murmur", "#cf9cff", "Ouça a melodia dos sinos e repita."],
  ["ambar", "Gruta de Âmbar", "cinder", "#ffb03a", "Quebre os blocos de âmbar antes que eles se refaçam."],
  ["obsidiana", "Gruta de Obsidiana", "umbra", "#b9a8f5", "Corra no escuro, de flor em flor."],
  ["jade", "Serra de Jade", "zephyr", "#5fe0a0", "Pule entre colunas sobre o abismo e agache quando o vento vier."],
  ["opala", "Geleira de Opala", "boreal", "#cfe8ff", "Passe agachado, ou o gelo fino se parte."],
  ["celestina", "Órbita de Celestina", "nova", "#8fa9ff", "Salte entre asteroides com um terço da gravidade."]
];
const trilho = $("trilho");
trilho.innerHTML = MUNDOS.map(([id, n, s, cor, t]) => `<article style="--cor:${cor}"><img src="mundos/${id}.jpg" alt="Combate em ${n}" loading="lazy" width="1600" height="808"><div><img src="sparks/${s}.png" alt="${SPARKS[s]}" width="256" height="256"><h3>${n}</h3><p>${t}</p></div></article>`).join("");
const andar = d => trilho.scrollBy({ left: d * (trilho.firstElementChild.offsetWidth + 18), behavior: calmo ? "auto" : "smooth" });
$("ant").onclick = () => andar(-1);
$("seg").onclick = () => andar(1);
trilho.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); andar(d); } };
}
