(() => {
const $ = (s, r = document) => r.querySelector(s);
const KEY = "leiva_admin_v1";
const base = JSON.parse(JSON.stringify(CONFIG));
let S = base;
try { const o = JSON.parse(localStorage.getItem(KEY) || "null"); if (o) S = Object.assign({}, base, o); } catch (e) {}
const money = n => "$ " + Number(n).toLocaleString("es-AR");
const wa = txt => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(txt)}`;
const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("on"), 2600); };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function render() {
  $("#lema").innerHTML = base.lema.map(x => `<span>|</span>${x}`).join("").replace("<span>|</span>", "");
  const hello = "¡Hola! Vi su web y quería consultar por un presupuesto.";
  ["#navWa", "#heroWa", "#waFloat"].forEach(s => $(s).href = wa(hello));
  $("#igLink").href = `https://instagram.com/${base.instagram}`;
  $("#year").textContent = new Date().getFullYear();

  $("#bento").innerHTML = S.servicios.map((s, i) => `
    <button class="tile t${i}" data-id="${s.id}">
      <img src="${esc(s.img)}" alt="${esc(s.titulo)}" loading="${i ? "lazy" : "eager"}">
      <span class="go" aria-hidden="true">→</span>
      <h3>${esc(s.titulo)}</h3><p>${esc(s.desc)}</p>
      <span class="price">${s.precio ? `Desde ${money(s.precio)} por ${s.unidad}` : "Cotizá por WhatsApp"}</span>
    </button>`).join("");
  document.querySelectorAll(".tile").forEach(b => b.onclick = () => {
    const s = S.servicios.find(x => x.id === b.dataset.id);
    window.open(wa(`¡Hola! Quiero un presupuesto de: ${s.titulo}.`), "_blank", "noopener");
  });

  $("#cf").innerHTML = S.obras.map((o, i) => `<button class="cf-i" data-i="${i}"><img src="${esc(o.img)}" alt="${esc(o.titulo)}" loading="lazy"><span>${esc(o.titulo)}</span></button>`).join("");
  document.querySelectorAll(".cf-i").forEach(b => b.onclick = () => {
    const o = S.obras[b.dataset.i]; $("#lbimg").src = o.img; $("#lbimg").alt = o.titulo; $("#lbcap").textContent = o.titulo; $("#lb").showModal();
  });
  flow();

  $("#pillars").innerHTML = base.pilares.map((p, i) => `<div class="pil"><i>${i + 1}</i><h3>${p.t}</h3><p>${p.d}</p></div>`).join("");
  $("#steps").innerHTML = base.pasos.map(p => `<li><h3>${p.t}</h3><p>${p.d}</p></li>`).join("");
  $("#qchips").innerHTML = S.servicios.map(s => `<label><input type="checkbox" value="${esc(s.titulo)}"><span>${esc(s.titulo)}</span></label>`).join("");

  const c = [`<li><a href="${wa(hello)}" target="_blank" rel="noopener">WhatsApp directo →</a></li>`,
    `<li><a href="https://instagram.com/${base.instagram}" target="_blank" rel="noopener">@${base.instagram}</a></li>`];
  if (base.telefono) c.push(`<li><a href="tel:${base.telefono}">${base.telefono}</a></li>`);
  if (base.email) c.push(`<li><a href="mailto:${base.email}">${base.email}</a></li>`);
  c.push(`<li class="small">${base.zona}</li>`);
  $("#contact").innerHTML = c.join("");
  if (base.mapaEmbed) $("#mapa").innerHTML = `<iframe src="${base.mapaEmbed}" loading="lazy" title="Mapa"></iframe>`;

  $("#ld").textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "HomeAndConstructionBusiness", name: base.nombre, description: base.rubro, image: "img/og.jpg", sameAs: [`https://instagram.com/${base.instagram}`], ...(base.telefono && { telephone: base.telefono }) });
}

/* quote form */
$("#qform").onsubmit = e => {
  e.preventDefault();
  const f = e.target, que = [...f.querySelectorAll("input[type=checkbox]:checked")].map(i => i.value);
  const txt = `¡Hola! Soy ${f.nombre.value}.\nQuiero presupuesto de: ${que.join(", ") || "consulta general"}\nDetalle: ${f.detalle.value || "-"}`;
  window.open(wa(txt), "_blank", "noopener"); toast("Abriendo WhatsApp…");
};

/* coverflow */
function flow() {
  const cf = $("#cf"), items = [...cf.children];
  const upd = () => {
    const mid = cf.scrollLeft + cf.clientWidth / 2;
    items.forEach(it => {
      const w = it.offsetWidth, d = (it.offsetLeft + w / 2 - mid) / w, a = Math.min(Math.abs(d), 2.2);
      it.style.transform = `translateZ(${-a * 90}px) rotateY(${Math.max(-1, Math.min(1, -d)) * 38}deg) scale(${1 - Math.min(a, 1) * .1})`;
      it.style.opacity = 1 - Math.min(a, 2) * .22;
    });
  };
  cf.onscroll = () => requestAnimationFrame(upd); upd(); addEventListener("resize", upd);
  const step = () => items[0].offsetWidth;
  $("#prev").onclick = () => cf.scrollBy({ left: -step(), behavior: "smooth" });
  $("#next").onclick = () => cf.scrollBy({ left: step(), behavior: "smooth" });
  cf.onkeydown = e => { if (e.key === "ArrowRight") $("#next").click(); if (e.key === "ArrowLeft") $("#prev").click(); };
}

/* hero 3D */
(function hero() {
  const st = $("#stage"), P = [...st.querySelectorAll(".pane")];
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const depth = [60, 20, 110]; let tx = 0, ty = 0, cx = 0, cy = 0, last = 0, t0 = performance.now();
  addEventListener("pointermove", e => { tx = (e.clientX / innerWidth - .5) * 2; ty = (e.clientY / innerHeight - .5) * 2; last = performance.now(); });
  (function loop(t) {
    if (t - last > 1800) { const s = (t - t0) / 1400; tx = Math.sin(s) * .7; ty = Math.cos(s * .8) * .4; }
    cx += (tx - cx) * .07; cy += (ty - cy) * .07;
    P.forEach((p, i) => {
      p.style.transform = `translate3d(${cx * depth[i] * .5}px,${cy * depth[i] * .4}px,${depth[i]}px) rotateY(${cx * 14 + (i - 1) * 4}deg) rotateX(${-cy * 9}deg)`;
      p.firstElementChild.nextElementSibling.style.setProperty("--sx", `${cx * 60 + Math.sin(t / 1200 + i) * 30}%`);
    });
    requestAnimationFrame(loop);
  })(0);
})();

/* nav */
const nav = $("#nav");
addEventListener("scroll", () => nav.classList.toggle("solid", scrollY > 40), { passive: true });
$("#burger").onclick = () => { const o = nav.classList.toggle("open"); $("#burger").setAttribute("aria-expanded", o); };
document.querySelectorAll("#menu a").forEach(a => a.onclick = () => { nav.classList.remove("open"); $("#burger").setAttribute("aria-expanded", false); });
$("#lb").onclick = e => { if (e.target.id !== "lbimg") $("#lb").close(); };
$("#lbx").onclick = () => $("#lb").close();
addEventListener("load", () => setTimeout(() => document.body.classList.add("ready"), 350));

/* panel de administración (demo: guarda en este navegador; en producción va con Supabase) */
const fileToData = f => new Promise(res => {
  const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => {
    const k = Math.min(1, 1000 / Math.max(im.width, im.height)), c = document.createElement("canvas");
    c.width = im.width * k; c.height = im.height * k; c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL("image/jpeg", .8));
  }; im.src = r.result; }; r.readAsDataURL(f);
});
function adminUI() {
  const d = JSON.parse(JSON.stringify(S));
  const b = $("#adminBody");
  b.innerHTML = `<h2>Panel de Leiva Cristales</h2><p class="small">Cambiá precios, textos y fotos. Los cambios se guardan en este navegador (demo).</p>
  <h3>WhatsApp de contacto</h3><input id="aw" value="${esc(d.whatsapp)}" inputmode="numeric" placeholder="5491122334455">
  <h3>Servicios</h3>${d.servicios.map((s, i) => `<div class="arow"><img src="${esc(s.img)}" alt=""><div class="f">
    <input data-k="titulo" data-i="${i}" value="${esc(s.titulo)}" aria-label="Título">
    <textarea data-k="desc" data-i="${i}" rows="2" aria-label="Descripción">${esc(s.desc)}</textarea>
    <input data-k="precio" data-i="${i}" value="${s.precio || ""}" inputmode="numeric" placeholder="Precio desde por ${s.unidad} (vacío = cotizar)" aria-label="Precio">
    <label class="small">Cambiar foto<input type="file" accept="image/*" data-img="${i}"></label></div></div>`).join("")}
  <h3>Galería de obras</h3><div class="agal">${d.obras.map((o, i) => `<div><img src="${esc(o.img)}" alt=""><button data-del="${i}" aria-label="Quitar foto">✕</button></div>`).join("")}</div>
  <p><label class="small">Agregar obra<input type="file" accept="image/*" id="addObra"></label></p>
  <div class="bar"><button class="btn" id="asave">Guardar cambios</button><button class="btn btn-line" id="areset">Restaurar original</button></div>`;
  b.oninput = e => { const t = e.target; if (t.dataset.k) d.servicios[t.dataset.i][t.dataset.k] = t.dataset.k === "precio" ? (parseInt(t.value.replace(/\D/g, "")) || null) : t.value; };
  b.onchange = async e => { const t = e.target;
    if (t.dataset.img !== undefined && t.files[0]) { d.servicios[t.dataset.img].img = await fileToData(t.files[0]); keep(); }
    if (t.id === "addObra" && t.files[0]) { d.obras.unshift({ img: await fileToData(t.files[0]), titulo: "Obra nueva" }); keep(); } };
  b.onclick = e => { const t = e.target;
    if (t.dataset.del !== undefined) { d.obras.splice(t.dataset.del, 1); keep(); }
    if (t.id === "asave") { d.whatsapp = $("#aw").value.replace(/\D/g, "") || d.whatsapp; save(d); }
    if (t.id === "areset") { localStorage.removeItem(KEY); location.reload(); } };
  function keep() { const w = $("#aw").value; S = Object.assign({}, S, d); adminUI(); $("#aw").value = w; }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify({ whatsapp: o.whatsapp, servicios: o.servicios, obras: o.obras })); S = Object.assign({}, base, o); render(); toast("Cambios guardados"); } catch (er) { toast("Las fotos pesan demasiado para guardar en este navegador"); } }
}
$("#openAdmin").onclick = () => {
  const pin = $("#adminBody"); $("#admin").showModal();
  pin.innerHTML = `<h2>Ingresar al panel</h2><p class="small">PIN de la demo: ${esc(base.pin)}</p><form id="pf"><input id="pi" type="password" inputmode="numeric" placeholder="PIN" aria-label="PIN" autofocus><button class="btn" type="submit">Entrar</button></form>`;
  $("#pf").onsubmit = e => { e.preventDefault(); $("#pi").value === base.pin ? adminUI() : toast("PIN incorrecto"); };
};
render();
})();
