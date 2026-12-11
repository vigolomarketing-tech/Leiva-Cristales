(() => {
const $ = (s, r = document) => r.querySelector(s);
const KEY = "leiva_admin_v2";
const base = JSON.parse(JSON.stringify(CONFIG));
let S = base;
try { const o = JSON.parse(localStorage.getItem(KEY) || "null"); if (o) S = Object.assign({}, base, o); } catch (e) {}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const wa = t => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(t)}`;
const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("on"), 2400); };
const go = t => window.open(wa(t), "_blank", "noopener");

function render() {
  const hi = "¡Hola! Vi su web y quería consultar.";
  ["#navWa", "#waFloat", "#endWa"].forEach(s => $(s).href = wa(hi));
  ["#navIg", "#endIg"].forEach(s => $(s).href = `https://instagram.com/${base.instagram}`);
  $("#lema").innerHTML = base.lema.join('<span>|</span>');
  $("#year").textContent = new Date().getFullYear();
  $("#rail").innerHTML = S.servicios.map(s => `<button class="arch" data-t="${esc(s.titulo)}"><span class="im"><img src="${esc(s.img)}" alt="${esc(s.titulo)}" loading="lazy"></span><span class="lb">${esc(s.titulo)}<i class="arr">↗</i></span></button>`).join("");
  const n = matchMedia("(max-width:820px)").matches ? 2 : 3, cols = Array.from({ length: n }, () => []);
  S.obras.forEach((o, i) => cols[i % n].push(o));
  $("#cols").innerHTML = cols.map((c, i) => `<div class="col" data-s="${[.06, -.05, .09][i]}">${c.map(o => `<button class="ph" data-t="${esc(o.titulo)}"><img src="${esc(o.img)}" alt="${esc(o.titulo)}" width="1125" height="1100" loading="lazy"><i class="arr">↗</i></button>`).join("")}</div>`).join("");
  document.querySelectorAll(".arch,.ph").forEach(b => b.onclick = () => go(`¡Hola! Me interesa algo como esto: ${b.dataset.t}.`));
  $("#ld").textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "HomeAndConstructionBusiness", name: base.nombre, image: "img/og.jpg", sameAs: [`https://instagram.com/${base.instagram}`] });
}

/* parallax suave del collage */
const cols = () => [...document.querySelectorAll(".col")];
let tick = false;
function par() {
  tick = false;
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const sec = $("#obras"), r = sec.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
  const d = r.top + r.height / 2 - innerHeight / 2;
  cols().forEach(c => c.style.transform = `translateY(${d * c.dataset.s}px)`);
}
addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(par); } }, { passive: true });

/* panel de administración (demo: guarda en este navegador; en producción va con Supabase) */
const fileToData = f => new Promise(res => {
  const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => {
    const k = Math.min(1, 1000 / Math.max(im.width, im.height)), c = document.createElement("canvas");
    c.width = im.width * k; c.height = im.height * k; c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL("image/jpeg", .8));
  }; im.src = r.result; }; r.readAsDataURL(f);
});
function adminUI() {
  const d = JSON.parse(JSON.stringify(S)), b = $("#adminBody");
  b.innerHTML = `<h2>Panel de Leiva Cristales</h2><p class="small">Cambiá fotos y textos. Los cambios se guardan en este navegador (demo).</p>
  <h3>WhatsApp de contacto</h3><input id="aw" value="${esc(d.whatsapp)}" inputmode="numeric" placeholder="5491122334455">
  <h3>Servicios</h3>${d.servicios.map((s, i) => `<div class="arow"><img src="${esc(s.img)}" alt=""><div class="f"><input data-i="${i}" value="${esc(s.titulo)}" aria-label="Título"><label class="small">Cambiar foto <input type="file" accept="image/*" data-img="${i}"></label></div></div>`).join("")}
  <h3>Galería</h3><div class="agal">${d.obras.map((o, i) => `<div><img src="${esc(o.img)}" alt=""><button data-del="${i}" aria-label="Quitar">✕</button></div>`).join("")}</div>
  <p><label class="small">Agregar foto <input type="file" accept="image/*" id="addObra"></label></p>
  <div class="bar2"><button class="btn" id="asave">Guardar</button><button class="btn btn-line" id="areset">Restaurar original</button></div>`;
  const keep = () => { const w = $("#aw").value; S = Object.assign({}, S, d); adminUI(); $("#aw").value = w; };
  b.oninput = e => { const t = e.target; if (t.dataset.i !== undefined && t.type !== "file") d.servicios[t.dataset.i].titulo = t.value; };
  b.onchange = async e => { const t = e.target;
    if (t.dataset.img !== undefined && t.files[0]) { d.servicios[t.dataset.img].img = await fileToData(t.files[0]); keep(); }
    if (t.id === "addObra" && t.files[0]) { d.obras.unshift({ img: await fileToData(t.files[0]), titulo: "Obra nueva" }); keep(); } };
  b.onclick = e => { const t = e.target;
    if (t.dataset.del !== undefined) { d.obras.splice(t.dataset.del, 1); keep(); }
    if (t.id === "asave") { d.whatsapp = $("#aw").value.replace(/\D/g, "") || d.whatsapp;
      try { localStorage.setItem(KEY, JSON.stringify({ whatsapp: d.whatsapp, servicios: d.servicios, obras: d.obras })); S = Object.assign({}, base, d); render(); toast("Cambios guardados"); } catch (er) { toast("Las fotos pesan demasiado para este navegador"); } }
    if (t.id === "areset") { localStorage.removeItem(KEY); location.reload(); } };
}
$("#openAdmin").onclick = () => {
  $("#admin").showModal();
  $("#adminBody").innerHTML = `<h2>Ingresar al panel</h2><p class="small">PIN de la demo: ${esc(base.pin)}</p><form id="pf"><input id="pi" type="password" inputmode="numeric" placeholder="PIN" aria-label="PIN"><br><br><button class="btn" type="submit">Entrar</button></form>`;
  $("#pf").onsubmit = e => { e.preventDefault(); $("#pi").value === base.pin ? adminUI() : toast("PIN incorrecto"); };
};
render();
})();
