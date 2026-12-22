/* Affichage du calendrier. Rien à modifier ici pour changer les activités : voir evenements.js. */
(() => {
  const COURT = { cercle: "Lecture", upop: "UPop", partenaire: "Activité" };
  const UPOP = "https://etienne-lefebvre.github.io/upop-outaouais/";
  // ?aujourdhui=2027-03-08 permet de voir le site comme il sera à une autre date
  const force = new URLSearchParams(location.search).get("aujourdhui");
  const auj = /^\d{4}-\d{2}-\d{2}$/.test(force || "") ? force
    : new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

  // échappe le HTML et met des espaces insécables devant la ponctuation double
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])).replace(/ ([!?:;»])/g, "\u00a0$1");
  const jourConnu = e => e.date.length === 10;
  const d = e => new Date((jourConnu(e) ? e.date : e.date + "-01") + "T12:00:00");
  const f = (e, o) => d(e).toLocaleDateString("fr-CA", o);
  const heure = h => { const [a, b] = h.split(":"); return `${+a}\u00a0h${b === "00" ? "" : "\u00a0" + b}`; };
  const passe = e => jourConnu(e) ? (e.jusquau || e.date) < auj : e.date < auj.slice(0, 7);
  const id = e => `a-${e.date}-${e.type}`;
  const mois = e => f(e, { month: "long" });
  const jour = e => jourConnu(e) ? d(e).getDate() + (e.jusquau ? "–" + +e.jusquau.slice(8) : "") : "?";
  const plage = e => { const z = { date: e.jusquau }; return `du ${d(e).getDate()}${mois(e) === mois(z) ? "" : " " + mois(e)} au ${d(z).getDate()} ${mois(z)}`; };
  const dateLongue = e => e.jusquau ? plage(e) : jourConnu(e)
    ? `${f(e, { weekday: "long" })} ${jour(e) === "1" ? "1er" : jour(e)} ${f(e, { month: "long" })}`
    : `${f(e, { month: "long" })}, date à confirmer`;
  const cle = e => jourConnu(e) ? e.date : e.date + "-00";

  const tous = [...(window.EVENEMENTS || [])].sort((a, b) => cle(a).localeCompare(cle(b)));
  const avenir = tous.filter(e => !passe(e));
  const passes = tous.filter(passe).reverse();

  /* ---------- fichier .ics pour ajouter à son agenda ---------- */
  // heure de Gatineau convertie en heure universelle, pour que tous les agendas la lisent bien
  const utc = (date, h) => {
    const [y, m, j] = date.split("-").map(Number), [hh, mm] = h.split(":").map(Number);
    const t = new Date(Date.UTC(y, m - 1, j, hh + 5, mm));
    const local = +new Intl.DateTimeFormat("en-GB", { timeZone: "America/Toronto", hour: "2-digit", hourCycle: "h23" }).format(t);
    if (local !== hh) t.setUTCHours(t.getUTCHours() - 1); // heure avancée
    return t.toISOString().replace(/[-:]|\.\d{3}/g, "");
  };
  function ics(e) {
    const x = s => String(s).replace(/([,;\\])/g, "\\$1");
    return "data:text/calendar;charset=utf-8," + encodeURIComponent(["BEGIN:VCALENDAR", "VERSION:2.0",
      "PRODID:-//Decroissance Outaouais//FR", "BEGIN:VEVENT", `UID:${id(e)}@decroissance-outaouais`,
      `DTSTAMP:${utc(auj, "12:00")}`, `DTSTART:${utc(e.date, e.debut)}`, `DTEND:${utc(e.date, e.fin)}`,
      `SUMMARY:${x(e.titre)}`, `LOCATION:${x(e.lieu)}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n"));
  }

  /* ---------- une activité dans une liste ---------- */
  function rangee(e) {
    const liens = [];
    if (!passe(e) && jourConnu(e) && (e.agenda || e.debut)) liens.push(e.agenda
      ? `<a href="${esc(e.agenda)}">Ajouter à mon agenda</a>`
      : `<a href="${ics(e)}" download="${id(e)}.ics">Ajouter à mon agenda</a>`);
    if (e.billets && !passe(e)) liens.push(`<a href="${esc(e.billets)}">Billetterie</a>`);
    // un cours terminé se trouve dans les archives de l'UPop, sinon sur sa page d'accueil
    if (e.cours) liens.push(`<a href="${UPOP}${tous.some(x => x.cours === e.cours && !passe(x)) ? "" : "archives.html#" + e.cours}">Voir le cours</a>`);
    if (e.facebook) liens.push(`<a href="${esc(e.facebook)}">Voir sur Facebook</a>`);
    liens.push(`<a class="retour" href="index.html#coquille">Retour à l’escargot</a>`);
    return `<li class="activite ${e.type}" id="${id(e)}">
      <div class="case" aria-hidden="true"><b${e.jusquau ? ' class="plage"' : ""}>${jour(e)}</b><span>${esc(mois(e))}</span></div>
      <div class="corps">
        <h3>${esc(e.titre).replace(/bien-être/g, '<span class="nb">$&</span>')}</h3>
        <p class="quand"><time datetime="${e.date}">${esc(dateLongue(e))}</time>${e.debut ? `, <span class="nb">de ${heure(e.debut)} à ${heure(e.fin)}</span>` : ""}</p>
        ${e.lieu ? `<p>${esc(e.lieu)}</p>` : ""}
        ${e.note ? `<p>${esc(e.note)}</p>` : ""}${e.avec ? `<p>Avec ${esc(e.avec)}</p>` : ""}
        <p class="liens">${liens.join("")}</p>
      </div></li>`;
  }

  document.querySelectorAll("[data-liste]").forEach(ul => {
    const max = +ul.dataset.max || Infinity;
    const src = ul.dataset.liste === "passes" ? passes : avenir;
    ul.innerHTML = src.length ? src.slice(0, max).map(rangee).join("")
      : `<li class="vide">Aucune activité à l’affiche pour le moment. Les prochaines dates sont annoncées sur <a href="https://www.facebook.com/decroissance.outaouais">notre page Facebook</a>.</li>`;
  });

  /* ---------- la coquille : la saison en spirale ---------- */
  const boite = document.querySelector("[data-coquille]");
  const petit = matchMedia("(max-width: 620px)"); // sur téléphone : moins de cases, mais plus lisibles
  const dessiner = () => {
    const MAX = petit.matches ? 11 : 14, PAS = Math.PI / 4, G = 1.62, R0 = 100, k = Math.log(G) / (2 * Math.PI);
    const vus = [...passes.slice(0, Math.max(MAX - avenir.length, 0)).reverse(), ...avenir].slice(0, MAX);
    const n = vus.length;
    const T0 = Math.PI * 0.86 - (n + 1) * PAS; // la dernière case s'ouvre à gauche, vers le texte
    const r = t => R0 * Math.exp(k * (t - T0));
    // léger tremblement du trait, comme l'encre du logo ; il dépend de la position, donc les cases voisines se touchent
    const encre = (x, y) => [x + 1.7 * Math.sin(y / 17 + 1.3) + 0.9 * Math.sin(y / 6.5 + x / 23), y + 1.7 * Math.sin(x / 19) + 0.9 * Math.sin(x / 7.5 + y / 21)];
    const pt = (t, m = 1) => encre(r(t) * m * Math.cos(t), r(t) * m * Math.sin(t));
    const chemin = p => "M" + p.map(q => q.map(v => v.toFixed(1)).join(" ")).join("L") + "Z";
    const bornes = [];
    const trace = (a, b) => {
      const p = [];
      for (let i = 0; i <= 28; i++) p.push(pt(a + (b - a) * i / 28, G));
      for (let i = 1; i < 10; i++) p.push(pt(b, G + (1 - G) * i / 10));
      for (let i = 28; i >= 0; i--) p.push(pt(a + (b - a) * i / 28));
      for (let i = 1; i < 10; i++) p.push(pt(a, 1 + (G - 1) * i / 10));
      bornes.push(...p);
      return chemin(p);
    };
    const centre = [];
    for (let i = 0; i <= 200; i++) centre.push(pt(T0 + i / 200 * 2 * Math.PI));
    const prochain = avenir[0], repos = prochain || vus[n - 1];
    const cases = vus.map((e, i) => {
      const a = T0 + i * PAS, m = a + PAS / 2, [cx, cy] = pt(m, (1 + G) / 2), s = r(m) / 100, p = passe(e);
      const ligne = (cls, dy, taille, txt) => `<text class="${cls}" x="${cx.toFixed(1)}" y="${(cy + dy * s).toFixed(1)}" font-size="${(taille * s).toFixed(1)}">${txt}</text>`;
      return `<a href="calendrier.html#${id(e)}" class="cellule ${e.type}${p ? " passee" : ""}${e === prochain ? " prochaine" : ""}" data-i="${i}" style="--i:${i}" aria-label="${esc(`${dateLongue(e)} : ${e.titre}${p ? " (passée)" : ""}`)}">
        <path d="${trace(a, a + PAS)}"/>${p
          ? ligne("n", 4, e.jusquau ? 16 : 25, jour(e)) + ligne("m", 16, petit.matches ? 12.5 : 11.5, esc(mois(e)))
          : ligne("n", -1, e.jusquau ? 16 : 27, jour(e)) + ligne("m", 12, petit.matches ? 13 : 11.5, esc(mois(e))) + ligne("t", 23, petit.matches ? 11 : 9, COURT[e.type])}</a>`;
    }).join("");
    // sur téléphone, pas de case « à suivre » : la coquille prend toute la largeur
    const suite = petit.matches ? "" : trace(T0 + n * PAS, T0 + (n + 0.62) * PAS), ms = T0 + (n + 0.31) * PAS, [sx, sy] = pt(ms, (1 + G) / 2);
    const xs = bornes.map(q => q[0]), ys = bornes.map(q => q[1]), b = 8;
    const x0 = Math.min(...xs) - b, y0 = Math.min(...ys) - b, w = Math.max(...xs) + b - x0, h = Math.max(...ys) + b - y0;
    boite.innerHTML = `<svg viewBox="${[x0, y0, w, h].map(v => v.toFixed(1)).join(" ")}" role="group" aria-label="Les activités de la saison, de la plus ancienne au centre à la plus lointaine au bord">
      ${suite && `<path class="suite" d="${suite}"/><text class="m apres" x="${sx.toFixed(1)}" y="${sy.toFixed(1)}" font-size="${(10 * r(ms) / 100).toFixed(1)}">à suivre</text>`}<path class="coeur" d="${chemin(centre)}"/>
      ${cases}
      <image href="img/logo-decroissance-outaouais.webp" x="-93" y="-98" width="204" height="204"/></svg>`;

    const carton = document.querySelector("[data-carton]");
    const montrer = e => {
      if (!carton || !e) return;
      const quand = dateLongue(e) + (jourConnu(e) && e.debut ? `, ${heure(e.debut)}` : "");
      carton.innerHTML = `<p class="gros">${e === prochain ? esc("Prochain rendez-vous : ") + esc(quand) : esc(quand[0].toUpperCase() + quand.slice(1))}</p>
        <p>${esc(e.titre)}</p><p>${esc(e.lieu || "Détails à confirmer")}</p>`;
    };
    montrer(repos);
    boite.querySelectorAll("a").forEach(a => {
      const e = vus[+a.dataset.i];
      ["mouseenter", "focus"].forEach(v => a.addEventListener(v, () => montrer(e)));
      ["mouseleave", "blur"].forEach(v => a.addEventListener(v, () => montrer(repos)));
    });
  };
  if (boite && tous.length) { dessiner(); petit.addEventListener("change", dessiner); }

  /* ---------- notes d'ébauche (à retirer au moment du passage à WordPress) ---------- */
  const notes = document.querySelectorAll(".note-ebauche"), btn = document.querySelector("[data-ebauche]");
  if (btn) {
    const mettre = v => {
      document.documentElement.classList.toggle("montre-notes", v);
      btn.setAttribute("aria-pressed", v);
      btn.textContent = v ? "Masquer les questions" : notes.length > 1 ? `Voir les ${notes.length} questions à régler` : "Voir la question à régler";
      try { localStorage.setItem("ebauche", v ? "1" : "0"); } catch {}
    };
    let garde = false;
    try { garde = localStorage.getItem("ebauche") === "1"; } catch {}
    mettre(garde);
    btn.addEventListener("click", () => {
      const v = btn.getAttribute("aria-pressed") !== "true";
      mettre(v);
      if (v && notes[0]) notes[0].scrollIntoView({ block: "center" });
    });
  }

  // les listes sont créées après le chargement : rejoindre l'ancre demandée
  const viser = () => {
    document.querySelector(".cible")?.classList.remove("cible");
    const el = location.hash.startsWith("#a-") && document.getElementById(location.hash.slice(1));
    if (el) { el.classList.add("cible"); el.scrollIntoView({ block: "center" }); }
  };
  viser();
  addEventListener("hashchange", viser);
})();
