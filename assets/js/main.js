// ===== CONFIGURACIÓN EDITABLE =====
// ID del video de YouTube (listado). Ej.: para https://youtu.be/AbC123xyz pon "AbC123xyz".
const VIDEO_ID = "2Xfik1Szqic";
// Las publicaciones de Zona Financiera se cambian en index.html (atributo data-post).
// ==================================

const btn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");
if (btn && nav) {
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
}

const videoSlot = document.getElementById("video-slot");
if (videoSlot && VIDEO_ID) {
  videoSlot.style.border = "0";
  videoSlot.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(VIDEO_ID)}" title="IBEC Capital" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
}

const embeds = document.querySelectorAll(".ig-embed[data-post]");
if (embeds.length) {
  embeds.forEach(el => {
    const u = el.dataset.post;
    el.innerHTML = `<blockquote class="instagram-media" data-instgrm-permalink="${u}" data-instgrm-version="14" data-instgrm-captioned>
      <a class="ig-slot" href="${u}" target="_blank" rel="noopener"><img src="assets/img/zona-financiera.jpg" alt=""><span>Instagram · Zona Financiera</span><span class="fine">↗</span></a></blockquote>`;
  });
  const s = document.createElement("script");
  s.async = true; s.src = "https://www.instagram.com/embed.js";
  document.body.appendChild(s);
}
