(function () {
  const C = window.INVITATIE;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);
  const setAll = (sel, text) => $$(sel).forEach((el) => (el.textContent = text));

  // ---------- Completează textele din config ----------
  const date = new Date(C.data);
  const dataLunga = date.toLocaleDateString("ro-RO", { day: "numeric", month: "long", year: "numeric" });
  const dataScurta = date.toLocaleDateString("ro-RO", { day: "2-digit", month: "2-digit", year: "numeric" });

  setAll("[data-bride]", C.mireasa);
  setAll("[data-groom]", C.mire);
  setAll("[data-initial-bride]", C.mireasa[0]);
  setAll("[data-initial-groom]", C.mire[0]);
  setAll("[data-city]", C.oras || "");
  setAll("[data-date-long]", dataLunga);
  setAll("[data-date-short]", dataScurta.replace(/\//g, "."));
  if (C.titluIntro) setAll("[data-intro-title]", C.titluIntro);
  [].concat(C.mesaj).forEach((text) => {
    const para = document.createElement("p");
    para.textContent = text;
    $("[data-message]").appendChild(para);
  });
  setAll("[data-rsvp-deadline]", C.rsvpPanaLa);
  document.title = `${C.mireasa} & ${C.mire} · Invitație de nuntă`;

  // fiecare familie pe rândul ei
  const fillFamily = (sel, wrap, list) => {
    list = [].concat(list || []).filter(Boolean);
    if (!list.length) return $(wrap).remove(), false;
    const box = $(sel);
    list.forEach((name) => {
      const line = document.createElement("span");
      line.className = "family-line";
      line.textContent = name;
      box.appendChild(line);
    });
    return true;
  };
  const areParinti = fillFamily("[data-parents]", "[data-parents-wrap]", C.parinti);
  const areNasi = fillFamily("[data-godparents]", "[data-godparents-wrap]", C.nasi);
  if (!areParinti && !areNasi) $("#family").remove();

  const evBox = $("#events");
  C.evenimente.forEach((ev) => {
    const card = document.createElement("div");
    card.className = "event-card reveal";
    card.innerHTML = `
      <h3></h3>
      <p class="time"></p>
      <p class="place"></p>
      <p class="addr"></p>
      ${ev.harta ? '<a target="_blank" rel="noopener">Vezi pe hartă</a>' : ""}`;
    card.querySelector("h3").textContent = ev.titlu;
    card.querySelector(".time").textContent = ev.ora;
    card.querySelector(".place").textContent = ev.loc;
    card.querySelector(".addr").textContent = ev.adresa;
    if (ev.harta) card.querySelector("a").href = ev.harta;
    evBox.appendChild(card);
  });

  // ---------- Fotografii ----------
  const img = (src, alt) => {
    const el = document.createElement("img");
    el.src = src; el.alt = alt; el.loading = "lazy";
    return el;
  };
  const gallery = $("#gallery");
  if (C.galerie && C.galerie.length) {
    C.galerie.forEach((src) => gallery.appendChild(img(src, `${C.mireasa} și ${C.mire}`)));
  } else gallery.remove();

  if (C.povesteFoto) $("#story-photo").appendChild(img(C.povesteFoto, `${C.mireasa} și ${C.mire}`));
  else $("#story-photo").remove();
  if (C.fotoFinal) $("#photo-band").appendChild(img(C.fotoFinal, `${C.mireasa} și ${C.mire}`));
  else $("#photo-band").remove();

  const storyText = $("#story-text");
  if (C.poveste && C.poveste.length) {
    C.poveste.forEach((t) => { const p = document.createElement("p"); p.textContent = t; storyText.appendChild(p); });
  } else $("#story").remove();

  // ---------- Countdown ----------
  const pad = (n) => String(n).padStart(2, "0");
  function tick() {
    let diff = Math.max(0, date - new Date());
    const d = Math.floor(diff / 864e5); diff -= d * 864e5;
    const h = Math.floor(diff / 36e5); diff -= h * 36e5;
    const m = Math.floor(diff / 6e4); diff -= m * 6e4;
    const s = Math.floor(diff / 1e3);
    $("#cd-days").textContent = d;
    $("#cd-hours").textContent = pad(h);
    $("#cd-mins").textContent = pad(m);
    $("#cd-secs").textContent = pad(s);
  }
  tick();
  setInterval(tick, 1000);

  // ---------- Animații la scroll ----------
  document.querySelectorAll("section > .title, .welcome-text, .signature, .story-photo, .story-body, .family-item, .countdown, form").forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.isIntersecting && (e.target.classList.add("visible"), io.unobserve(e.target)));
  }, { threshold: 0.15 });
  $$(".reveal").forEach((el) => io.observe(el));

  // ---------- RSVP ----------
  const form = $("#rsvp-form");
  const status = $("#form-status");
  const ifYes = $(".if-yes");

  form.addEventListener("change", (e) => {
    if (e.target.name === "participare") ifYes.classList.toggle("hidden", e.target.value === "Nu");
    if (e.target.name === "cazare") $(".if-cazare").classList.toggle("hidden", e.target.value !== "Da");
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.className = "form-status";
    const fd = new FormData(form);

    if (fd.get("website")) return; // bot
    if (!fd.get("nume").trim()) return showErr("Vă rugăm să completați numele.");
    if (!fd.get("participare")) return showErr("Vă rugăm să alegeți dacă veți participa.");

    if (fd.get("participare") === "Nu") {
      fd.set("adulti", "0"); fd.set("copii", "0");
      fd.set("meniu", ""); fd.set("cazare", "");
    }
    if (fd.get("cazare") !== "Da") fd.set("nopti", "");
    fd.delete("website");

    const btn = form.querySelector("button");
    btn.disabled = true;
    status.textContent = "Se trimite...";

    try {
      if (C.rsvpUrl) {
        // no-cors: Google Apps Script nu trimite antete CORS, dar primește datele
        await fetch(C.rsvpUrl, { method: "POST", mode: "no-cors", body: new URLSearchParams(fd) });
      } else {
        console.warn("rsvpUrl nu e setat în config.js; mod demo, nimic nu a fost salvat.", Object.fromEntries(fd));
        await new Promise((r) => setTimeout(r, 600));
      }
      form.querySelectorAll("label, fieldset, .if-yes, button").forEach((el) => (el.style.display = "none"));
      const intro = $(".rsvp-intro");
      if (intro) intro.style.display = "none";
      status.className = "form-status ok";
      status.textContent = fd.get("participare") === "Da"
        ? "Mulțumim! Abia așteptăm să sărbătorim împreună. ♡"
        : "Mulțumim că ne-ați anunțat. Ne veți lipsi! ♡";
    } catch (err) {
      showErr("Nu am putut trimite confirmarea. Vă rugăm încercați din nou.");
      btn.disabled = false;
    }
  });

  function showErr(msg) {
    status.className = "form-status err";
    status.textContent = msg;
  }

  // ---------- Muzică de fundal ----------
  // Browserele nu lasă muzica să pornească singură cu sunet, așa că pornește
  // la prima atingere / click pe pagină. Butonul din colț o oprește sau o repornește.
  (function music() {
    const btn = $("#music-toggle");
    if (!C.muzica || !btn) return;
    const audio = new Audio(C.muzica);
    const start = Number(C.muzicaStart) || 0;
    audio.preload = "auto";
    audio.addEventListener("loadedmetadata", () => {
      if (start && audio.currentTime < start) audio.currentTime = start;
    }, { once: true });
    // La final reia de la aceeași secundă, nu de la început.
    audio.addEventListener("ended", () => { audio.currentTime = start; audio.play().catch(() => {}); });
    audio.volume = C.volumMuzica ?? 0.5;
    let userPaused = false;

    const render = () => {
      const playing = !audio.paused;
      btn.classList.toggle("playing", playing);
      btn.setAttribute("aria-pressed", String(playing));
      btn.setAttribute("aria-label", playing ? "Oprește muzica" : "Pornește muzica");
    };
    const play = () => audio.play().then(render).catch(render);

    audio.addEventListener("canplay", () => { btn.hidden = false; }, { once: true });
    audio.addEventListener("error", () => btn.remove(), { once: true });
    audio.addEventListener("play", render);
    audio.addEventListener("pause", render);

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (audio.paused) { userPaused = false; play(); }
      else { userPaused = true; audio.pause(); }
    });

    const firstTouch = (e) => {
      if (e.target.closest && e.target.closest("#music-toggle")) return;
      ["pointerdown", "keydown", "touchend"].forEach((t) => document.removeEventListener(t, firstTouch, true));
      if (!userPaused && audio.paused) play();
    };
    ["pointerdown", "keydown", "touchend"].forEach((t) => document.addEventListener(t, firstTouch, true));

    // Unele browsere (desktop) permit pornirea directă: încercăm.
    play();

    // Se oprește când pagina e în fundal și repornește la întoarcere.
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { if (!audio.paused) { audio.pause(); audio.dataset.resume = "1"; } }
      else if (audio.dataset.resume) { delete audio.dataset.resume; if (!userPaused) play(); }
    });
  })();
})();
