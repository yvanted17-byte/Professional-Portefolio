
(() => {
    const root = document.documentElement;
    const $ = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reducedMotion) root.classList.add("calm");

    const clamp = (v, min = 0, max = 1) => Math.min(Math.max(v, min), max);
    const mix = (a, b, t) => a + (b - a) * t;
    const smooth = (t) => t * t * (3 - 2 * t);
    const random = (n) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };   // the same places on every visit

    const DE = {
        "nav.about": "Über mich",
        "nav.cv": "Lebenslauf",
        "nav.projects": "Projekte",
        "nav.hackathon": "Hackathon",
        "nav.stats": "Statistiken",
        "nav.skills": "Skills",
        "nav.contact": "Kontakt",
        "swing.answer": "Frag Yvan",
        "swing.lead": "Informatikstudent an der RPTU Kaiserslautern auf der Suche nach einer Werkstudentenstelle.",
        "hero.work": "Meine Arbeit",
        "hero.cv": "Mein Lebenslauf",
        "about.side": "<strong>B.Sc. Informatik</strong><br>RPTU Kaiserslautern<br>Voraussichtlicher Abschluss 2028",
        "about.title": "Über mich",
        "about.p1": "Ich bin ein motivierter Lerner und verbessere mich Schritt für Schritt, jeden Tag. Dieses Portfolio ist Teil dieses Weges: Alles hier habe ich auf Basis eigener Recherche und der Fähigkeiten programmiert, die ich mir unterwegs angeeignet habe.",
        "about.p2": "Ich bin aktives Mitglied von JustCode Kaiserslautern und offen für Praktika und Werkstudentenstellen, um zu lernen, wie professionelle Teams Software entwickeln und ausliefern.",
        "about.quote": "„Schritt für Schritt entwickle ich mich weiter.“",
        "about.goal": "Ziel",
        "about.goal.v": "DevOps Engineer",
        "about.good": "Stärken",
        "about.good.v": "Problemlösung, saubere Architektur, Teamarbeit",
        "about.open": "Offen für",
        "about.open.v": "Werkstudentenstellen und Praktika",
        "exp.side": "Alle Daten und Details stehen in <a href=\"#cv\">meinem Lebenslauf</a>.",
        "exp.title": "Studium und Erfahrung",
        "exp.1.when": "2025 bis 2028",
        "exp.1.role": "Informatikstudent",
        "exp.1.text": "RPTU Kaiserslautern: saubere Architektur, Problemlösung, Grundlagen der Informatik.",
        "exp.2.when": "2026 bis heute",
        "exp.2.role": "Aktives Mitglied, ehrenamtlich",
        "exp.2.text": "JustCode Kaiserslautern: Coding-Projekte und Frontend-Workshops.",
        "exp.3.when": "November 2026",
        "exp.3.role": "Hackathon-Teilnehmer",
        "exp.3.text": "42-Hackathon Kaiserslautern: Betze-Takt, im Zweierteam entwickelt.",
        "cv.side": "<strong>PDF</strong><br>2 Seiten, A4<br>Stand Dezember 2026",
        "cv.title": "Mein Lebenslauf",
        "cv.text": "Mein Studium, meine Projekte und meine Skills auf zwei Seiten, auf Deutsch oder auf Englisch.",
        "cv.main": "Lebenslauf herunterladen",
        "cv.other": "Englische Version",
        "cv.note": "Für Bewerbungssoftware gibt es eine <a href=\"cv/Lebenslauf_Yvan_Tedongmo_Nguimdo_einspaltig.pdf\" download>einfache Version mit einer Spalte</a>.",
        "data.type": "Art",
        "data.commits": "Meine Commits",
        "data.tech": "Gebaut mit",
        "proj.title": "Projekte",
        "proj.sub": "Repositories, die ich gebaut oder mitentwickelt habe. Klick auf ein Bild, um mehr zu lesen.",
        "proj.open": "Code auf GitHub ansehen",
        "proj.private": "Der Code ist privat.",
        "proj.close": "Schließen",
        "proj.0.type": "Team, privat",
        "proj.0.text": "Eine Plattform zur Fahrzeugvermietung für eine Vermietungsagentur in Kamerun, die Flottenverwaltung, Kundenbuchungen, Zahlungen und den Vermietungsbetrieb in einem System vereint. Kunden nutzen eine responsive Website und Android/iOS-Apps, das Personal der Agentur ein Admin-Dashboard.",
        "proj.1.type": "Team, Hackathon",
        "proj.1.text": "Entzerrt die Shuttle-Abfahrten nach Spielen am Betzenberg: Vorrang für Fans mit Zug oder eingeschränkter Mobilität, dazu ein Live-Dashboard für Polizei und Stadt.",
        "proj.2.type": "Solo",
        "proj.2.text": "Python von null lernen: Skript-Übungen mit Fokus auf Logik und Automatisierung.",
        "proj.3.type": "JustCode-Training",
        "proj.3.text": "Übungsbasiertes Frontend-Training von JustCode Kaiserslautern: Layouts, Komponenten und responsive Seiten.",
        "proj.4.type": "Solo, diese Seite",
        "proj.4.name": "Professionelles Portfolio",
        "proj.4.text": "Die Seite, auf der du gerade bist: heller und dunkler Modus, Deutsch und Englisch, Scroll-Animationen und Statistiken aus meinem GitHub.",
        "proj.5.type": "Solo",
        "proj.5.text": "Mach Handzeichen vor deiner Webcam und löse eine Technik mit Sound aus, wie ein Ninja in einem Anime. Das Programm kennt 8 Zeichen und 5 Techniken, mit einer oder beiden Händen.",
        "proj.6.type": "Offen für alle",
        "proj.6.text": "Mein 30-Tage-Weg durch Rust: pro Tag eine Lektion, Übungen und ein kleines Projekt, geprüft von einer CI-Pipeline. Alle können mitmachen und ihre Lösungen teilen.",
        "hack.side": "<strong>42-Hackathon Kaiserslautern</strong><br>Track 3<br>28. November 2026",
        "hack.lead": "Nach einem Spiel am Betze fahren rund 11.000 Fans gleichzeitig los und warten im Schnitt etwa 32 Minuten auf ein Shuttle. Wir haben eine App gebaut, die die Abfahrten entzerrt.",
        "hack.text": "Gleiche Shuttles, ein Drittel weniger Wartezeit, und Fans mit Vorrang fahren zuerst. Mit einer eigenen Shuttle-Spur sinkt die simulierte Wartezeit auf etwa 7 Minuten.",
        "hack.btn": "Zum Repository",
        "hack.did": "Mein Beitrag",
        "hack.l1": "Fan-Seite (DE/EN) und Polizei-Dashboard gebaut",
        "hack.l2": "Fan-Tickets live mit den Dashboard-Zahlen verknüpft",
        "hack.l3": "QR-Code-Ablauf und Admin-Login ergänzt",
        "hack.l4": "Der Jury die Fan-Seite der Live-Demo gezeigt",
        "hack.before": "Mittlere Wartezeit vorher",
        "hack.after": "Mit unserer App (simuliert)",
        "stats.title": "GitHub in Zahlen",
        "stats.sub": "Gemessen an meinen Repositories und Teamprojekten, Dezember 2026",
        "stats.commits": "Commits",
        "stats.projects": "Projekte auf GitHub",
        "stats.lines": "Zeilen beim Hackathon",
        "stats.hack": "Hackathon",
        "stats.other": "Sonstige",
        "stats.langnote": "Sprachen aller 7 Projekte, Team-Repositories eingeschlossen (Yamo Drive, Betze-Takt).",
        "skills.title": "Technische Skills",
        "contact.side": "Zurzeit lerne ich die Grundlagen von AWS und DevOps.",
        "contact.title": "Lass uns zusammen&shy;arbeiten",
        "contact.text": "Du suchst einen Werkstudenten oder Praktikanten, der schnell lernt? Ich bin nur eine Nachricht entfernt.",
        "contact.mail": "E-Mail",
        "contact.discord": "Mein Profil öffnen",
        "footer.top": "Nach oben"
    };
    const UI = {
        en: { lang: "Language", night: "Dark mode", pause: "Pause the pendulum", menu: "Open menu",
              copied: "Email copied to clipboard", lang_label: "Language", kind: { lang: "Language", framework: "Framework", tool: "Tool" } },
        de: { lang: "Sprache", night: "Dunkelmodus", pause: "Pendel anhalten", menu: "Menü öffnen",
              copied: "E-Mail in die Zwischenablage kopiert", lang_label: "Sprache", kind: { lang: "Sprache", framework: "Framework", tool: "Tool" } }
    };

    const i18nEls = $$("[data-i18n]");
    const EN = {};
    i18nEls.forEach((el) => { EN[el.dataset.i18n] = el.innerHTML; });  // English comes from the HTML itself

    let lang = localStorage.getItem("lang") || (navigator.language || "en").slice(0, 2);
    if (!["en", "de"].includes(lang)) lang = "en";

    const applyLang = (next) => {
        lang = next;
        root.lang = next;
        localStorage.setItem("lang", next);
        const dict = next === "de" ? DE : EN;
        i18nEls.forEach((el) => {
            const value = dict[el.dataset.i18n] ?? EN[el.dataset.i18n];
            if (value !== undefined) el.innerHTML = value;
        });
        $$(".lang-switch button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === next)));
        $(".lang-switch").setAttribute("aria-label", UI[next].lang_label);
        $(".menu-toggle").setAttribute("aria-label", UI[next].menu);
        dn.setAttribute("aria-label", UI[next].night);
        tag.setAttribute("aria-label", UI[next].pause);
        showCv();
        showQuestion();
        measureSwing();
        updateSkills(true);
    };

    /* The CV in the language of the page comes first, the second button has the other language */
    const CV = { en: "cv/CV_Yvan_Tedongmo_Nguimdo.pdf", de: "cv/Lebenslauf_Yvan_Tedongmo_Nguimdo.pdf" };
    const showCv = () => {
        $(".cv-main").href = $(".cv-pages").href = CV[lang];
        $(".cv-other").href = CV[lang === "en" ? "de" : "en"];
        $$(".cv-pages img").forEach((img, i) => { img.src = `cv/preview-${lang}-${2 - i}.jpg`; });   // page 2 lies behind page 1
    };

    $$(".lang-switch button").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (btn.dataset.lang === lang) return;
            if (reducedMotion) return applyLang(btn.dataset.lang);
            root.classList.add("i18n-fade");                 // quick fade out, swap text, fade back in
            setTimeout(() => { applyLang(btn.dataset.lang); root.classList.remove("i18n-fade"); }, 250);
        });
    });

    /* Day / night switch: the sun pulls in its rays, turns into an eclipse and comes out as a moon */
    const dn = $(".daynight");
    const [rays, disc, ring, flare, moon] = ["rays", "disc", "ring", "flare", "moon"].map((name) => $(".dn-" + name, dn));
    let dnPos = root.dataset.theme === "dark" ? 1 : 0;
    let dnGoal = dnPos;
    let dnFrame = 0;

    // A moon is a disc with a second disc cut out of it; d says how far the second one has moved to the top right
    const moonPath = (R, r, d) => {
        const u = Math.SQRT1_2;
        const circle = (x, y, q) => `M${x - q} ${y}a${q} ${q} 0 1 0 ${2 * q} 0a${q} ${q} 0 1 0 ${-2 * q} 0z`;
        if (d <= R - r) return circle(0, 0, R) + circle(d * u, -d * u, r);
        const a = (R * R - r * r + d * d) / (2 * d);
        const h = Math.sqrt(Math.max(R * R - a * a, 0));
        return `M${(a + h) * u} ${(h - a) * u}A${R} ${R} 0 ${a > 0 ? 1 : 0} 1 ${(a - h) * u} ${(-a - h) * u}A${r} ${r} 0 ${a > d ? 1 : 0} 0 ${(a + h) * u} ${(h - a) * u}z`;
    };

    function drawSwitch(p) {                                          // 0 = day, 0.5 = eclipse, 1 = night
        const dusk = smooth(clamp(p / 0.42));
        const eclipse = smooth(clamp(1 - Math.abs(p - 0.5) / 0.18));
        const rise = smooth(clamp((p - 0.54) / 0.46));
        dn.style.setProperty("--p", p.toFixed(4));
        dn.style.setProperty("--k", Math.sin(Math.PI * p).toFixed(4));

        const from = mix(10.2, 10.8, dusk), to = mix(14.6, 10.8, dusk);
        rays.setAttribute("d", [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const c = Math.cos(i * Math.PI / 4), s = Math.sin(i * Math.PI / 4);
            return `M${c * from} ${s * from}L${c * to} ${s * to}`;
        }).join(""));
        rays.style.stroke = `color-mix(in srgb, #ffdca8 ${dusk * 100}%, #231815)`;
        rays.style.opacity = clamp((0.96 - dusk) * 6);

        disc.setAttribute("r", mix(6.9, 11, dusk));
        disc.style.fill = `color-mix(in srgb, #0d0806 ${dusk * 100}%, #231815)`;
        disc.style.opacity = 1 - clamp((p - 0.57) / 0.2);

        ring.setAttribute("r", 11.4);
        ring.style.opacity = eclipse;
        flare.setAttribute("cx", 11.4 * Math.cos((p - 0.5) * 5 - 0.8));
        flare.setAttribute("cy", 11.4 * Math.sin((p - 0.5) * 5 - 0.8));
        flare.style.opacity = eclipse;

        moon.setAttribute("d", moonPath(11.4, mix(11, 9.6, rise), mix(0.2, 6.4, rise)));
        moon.style.opacity = clamp((p - 0.57) / 0.12);
    }

    function setTheme(name) {
        if (root.dataset.theme !== name) {
            root.dataset.theme = name;
            localStorage.setItem("theme", name);
        }
        dn.setAttribute("aria-checked", String(name === "dark"));
    }

    dn.addEventListener("click", () => {
        dnGoal = dnGoal ? 0 : 1;
        const name = dnGoal ? "dark" : "light";
        cancelAnimationFrame(dnFrame);
        if (reducedMotion) { dnPos = dnGoal; drawSwitch(dnPos); setTheme(name); return; }
        const start = performance.now(), from = dnPos, time = 1150 * Math.abs(dnGoal - from);
        const step = (now) => {
            const t = clamp((now - start) / time);
            dnPos = mix(from, dnGoal, t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t));
            drawSwitch(dnPos);
            if (t > 0.3) setTheme(name);                               // the page follows when the eclipse begins
            if (t < 1) dnFrame = requestAnimationFrame(step);
        };
        dnFrame = requestAnimationFrame(step);
    });
    drawSwitch(dnPos);
    setTheme(root.dataset.theme);

    const menuBtn = $(".menu-toggle");
    const navLinks = $(".nav-links");
    const closeMenu = () => { navLinks.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); };
    menuBtn.addEventListener("click", () => {
        const open = navLinks.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
    });
    navLinks.addEventListener("click", (e) => { if (e.target.closest("a")) closeMenu(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

    /* First page: a pendulum. Right of its cord you read the question, left of it the answer */
    const QUESTIONS = {
        en: ["Need a working student?", "Need a hand in your team?", "Need someone who learns fast?"],
        de: ["Werkstudent gesucht?", "Verstärkung fürs Team?", "Jemand, der schnell lernt?"]
    };
    const first = $(".first");
    const swing = $(".swing");
    const arm = $(".swing-arm");
    const tag = $(".swing-tag");
    const askEl = $(".swing-ask span");
    const answerEl = $(".swing-answer span");
    const OMEGA = 2 * Math.PI / 5.2;                                   // there and back in 5.2 seconds
    const pend = { angle: 0, speed: 0, max: 0.3, pivot: 500, question: 0, swapped: false, held: false, paused: false, open: !root.classList.contains("is-loading"), frame: 0, last: 0 };

    function showQuestion() { askEl.textContent = QUESTIONS[lang][pend.question % QUESTIONS[lang].length]; }

    function measureSwing() {                                         // how far does the pendulum have to go, so that every sentence is free?
        if (reducedMotion) return;
        const W = swing.clientWidth, H = swing.clientHeight;
        const part = pend.angle / pend.max;
        let half = 0, top = H, bottom = 0;
        const look = (el) => {
            const range = document.createRange();
            range.selectNodeContents(el);
            const zoom = el.getBoundingClientRect().width / el.offsetWidth || 1;
            [...range.getClientRects()].forEach((r) => { half = Math.max(half, r.width / zoom / 2); });
            top = Math.min(top, el.offsetTop);
            bottom = Math.max(bottom, el.offsetTop + el.offsetHeight);
        };
        QUESTIONS[lang].forEach((q) => { askEl.textContent = q; look(askEl); });
        look(answerEl);
        showQuestion();

        const tagSize = tag.offsetHeight;
        const reach = half + Math.max(16, W * 0.02);                   // the cord passes the widest line
        const tagY = clamp(H * 0.77, bottom + tagSize * 0.75, H - tagSize * 0.75);
        const ratio = (W / 2 + (W < 700 ? 6 : -90)) / reach;           // and the tag stays on the screen
        pend.pivot = clamp(ratio > 1.03 ? (tagY - ratio * top) / (ratio - 1) : 3 * H, H * 0.45, H * 3);
        pend.max = Math.atan(reach / (top + pend.pivot));
        pend.angle = part * pend.max;
        swing.style.setProperty("--pivot", -pend.pivot + "px");
        swing.style.setProperty("--cord", tagY + pend.pivot - tagSize / 2 - 8 + "px");
        drawSwing();
    }

    function drawSwing() {
        const slope = Math.tan(pend.angle), middle = swing.clientWidth / 2;
        swing.style.setProperty("--x0", middle + slope * pend.pivot + "px");
        swing.style.setProperty("--x1", middle + slope * (pend.pivot + swing.clientHeight) + "px");
        arm.style.transform = `rotate(${-pend.angle}rad)`;
        if (pend.angle > pend.max * 0.97 && !pend.swapped) { pend.question++; pend.swapped = true; showQuestion(); }  // nobody sees the change here
        if (pend.angle < 0) pend.swapped = false;
    }

    function swingStep(now) {
        const dt = Math.min((now - pend.last) / 1000, 0.05) / 4;
        pend.last = now;
        if (pend.open && !pend.held && !pend.paused) {
            for (let i = 0; i < 4; i++) {
                const energy = (pend.speed ** 2 + (OMEGA * pend.angle) ** 2) / (OMEGA * pend.max) ** 2;
                if (energy < 0.001) pend.speed = -0.2 * OMEGA * pend.max;
                pend.speed += (-OMEGA * OMEGA * pend.angle + 1.4 * pend.speed * (1 - energy)) * dt;   // always finds back to its full swing
                pend.angle += pend.speed * dt;
            }
        }
        drawSwing();
        pend.frame = scrollY < first.offsetHeight ? requestAnimationFrame(swingStep) : 0;
    }
    function startSwing() {
        if (reducedMotion || pend.frame || scrollY >= first.offsetHeight) return;
        pend.last = performance.now();
        pend.frame = requestAnimationFrame(swingStep);
    }

    // some stars for the night: each one twinkles in its own rhythm
    for (let i = 1; i <= 30; i++) {
        const star = document.createElement("i");
        star.style.cssText = `left:${random(i) * 100}%;top:${random(i + 200) * 68}%;--size:${6 + random(i + 400) ** 2 * 14}px;animation-delay:${-random(i + 600) * 6.4}s`;
        $(".stars").append(star);
    }

    // pull the tag to swing it yourself, click it to stop it
    let pulled = 0, pulledAt = 0;
    tag.addEventListener("pointerdown", (e) => {
        pend.held = true; pulled = 0; pulledAt = e.timeStamp;
        tag.setPointerCapture(e.pointerId);
    });
    tag.addEventListener("pointermove", (e) => {
        if (!pend.held) return;
        const box = swing.getBoundingClientRect();
        const angle = clamp(Math.atan2(e.clientX - box.left - box.width / 2, e.clientY - box.top + pend.pivot), -1.15 * pend.max, 1.15 * pend.max);
        const dt = Math.max((e.timeStamp - pulledAt) / 1000, 0.008);
        pulled += Math.abs(e.movementX) + Math.abs(e.movementY);
        if (pulled < 5) return;
        pend.speed = clamp((angle - pend.angle) / dt, -OMEGA * pend.max, OMEGA * pend.max);
        pend.angle = angle; pulledAt = e.timeStamp;
    });
    ["pointerup", "pointercancel"].forEach((type) => tag.addEventListener(type, () => { pend.held = false; }));
    tag.addEventListener("click", () => {
        if (pulled >= 5) { pulled = 0; return; }
        pend.paused = !pend.paused;
        tag.setAttribute("aria-pressed", String(pend.paused));
    });

    /* The photo hangs on a cord: scrolling gives it a push, and you can pull it or tap it like the tag on the first page */
    const hang = $(".hang");
    const card = $(".hang-card");
    const photo = { angle: 0, speed: 0, y: scrollY, frame: 0, last: 0, held: false, grip: 0, way: 0, at: 0 };

    function movePhoto(now) {
        const dt = Math.min((now - photo.last) / 1000, 0.05);
        photo.last = now;
        if (!photo.held) {
            photo.speed += (-26 * photo.angle - 1.9 * photo.speed) * dt;
            photo.angle = clamp(photo.angle + photo.speed * dt, -8, 8);
        }
        const moving = photo.held || Math.abs(photo.angle) + Math.abs(photo.speed) > 0.05;
        hang.style.willChange = moving ? "transform" : "";                             // an own layer: painted once, then only turned
        hang.style.transform = moving ? `rotate(${photo.angle.toFixed(3)}deg)` : "";   // at rest it is a normal, straight element
        photo.frame = moving ? requestAnimationFrame(movePhoto) : 0;
    }
    function startPhoto() {
        if (photo.frame) return;
        photo.last = performance.now();
        photo.frame = requestAnimationFrame(movePhoto);
    }
    function pushPhoto() {
        const way = scrollY - photo.y;
        photo.y = scrollY;
        if (reducedMotion || photo.held) return;
        photo.speed = clamp(photo.speed + way * 0.06, -16, 16);
        startPhoto();
    }
    function gripAngle(e) {                                                            // in degrees, seen from the top end of the cord
        const box = hang.offsetParent.getBoundingClientRect();
        const x = e.clientX - box.left - hang.offsetLeft - hang.offsetWidth / 2;
        const y = e.clientY - box.top - hang.offsetTop;
        return Math.atan2(-x, y) * 180 / Math.PI;
    }
    card.addEventListener("pointerdown", (e) => {
        if (reducedMotion || e.button) return;
        photo.held = true;
        photo.grip = gripAngle(e) - photo.angle;
        photo.speed = photo.way = 0;
        photo.at = e.timeStamp;
        card.setPointerCapture(e.pointerId);
        startPhoto();
    });
    card.addEventListener("pointermove", (e) => {
        if (!photo.held) return;
        const angle = clamp(gripAngle(e) - photo.grip, -8, 8);
        const dt = Math.max((e.timeStamp - photo.at) / 1000, 0.008);
        photo.way += Math.abs(e.movementX) + Math.abs(e.movementY);
        photo.speed = clamp((angle - photo.angle) / dt, -30, 30);
        photo.angle = angle;
        photo.at = e.timeStamp;
    });
    ["pointerup", "pointercancel"].forEach((type) => card.addEventListener(type, (e) => {
        if (!photo.held) return;
        photo.held = false;
        if (e.timeStamp - photo.at > 120) photo.speed = 0;                              // held still before letting go
        if (type === "pointerup" && photo.way < 5) photo.speed = gripAngle(e) > photo.angle ? -15 : 15;   // a click or a tap pushes it away
    }));

    /* Skills: the logos start scattered, form a line, then a circle that turns, one logo at a time */
    const skillsSection = $(".skills");
    const stage = $(".skills-stage");
    const caption = $(".skills-caption");
    const skills = $$(".skill");
    const nameEl = $(".skill-name");
    const kindEl = $(".skill-kind");
    const countEl = $(".skill-count");
    const barEl = $(".skills-bar");
    const morph = { goal: 0, now: 0, frame: 0, last: 0, active: -1, w: 0, h: 0, size: 56, radius: 200, gap: 60, line: 0.86 };

    function measureSkills() {
        if (reducedMotion) return;
        morph.w = stage.clientWidth;
        morph.h = stage.clientHeight;
        const k = 2 * Math.sin(Math.PI / skills.length) / 1.14;        // logos in the circle almost touch
        morph.radius = (Math.min(morph.w, morph.h) - 6) / (2 + 1.55 * k);
        morph.size = morph.radius * k;
        morph.gap = morph.w > 480 ? (morph.w - morph.size) / (skills.length - 1) : morph.size * 1.15;
        morph.line = Math.min(0.86, morph.gap * 0.92 / morph.size);     // in the line the logos stand next to each other
        stage.style.setProperty("--size", morph.size.toFixed(1) + "px");
    }

    function drawSkills(force) {
        const p = morph.now, last = skills.length - 1;
        const turn = clamp((p - 0.47) / 0.5) * last;                   // which logo is on top
        skills.forEach((el, i) => {
            const late = random(i) * 0.05;                              // they don't all leave at the same moment
            const line = smooth(clamp((p - 0.01 - late) / 0.15));
            const circle = smooth(clamp((p - 0.23 - late) / 0.16));
            const top = smooth(clamp(1 - Math.abs(i - turn))) * circle;
            const angle = (i - turn) / skills.length * 2 * Math.PI - Math.PI / 2;
            const x = mix(mix((random(i + 40) - 0.5) * morph.w * 0.96, (i - last / 2) * morph.gap, line), Math.cos(angle) * morph.radius, circle);
            const y = mix(mix((random(i + 80) - 0.5) * morph.h * 0.86, 0, line), Math.sin(angle) * morph.radius, circle);
            const tilt = (random(i + 120) - 0.5) * 90 * (1 - line);
            const scale = mix(mix(1.15, morph.line, line), 1, circle) + top * 0.5;
            el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${tilt.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
            el.style.opacity = mix(0.55, 1, line).toFixed(3);
            el.style.zIndex = top > 0.3 ? 2 : 1;
        });
        caption.style.setProperty("--cap", smooth(clamp((p - 0.4) / 0.06)).toFixed(3));
        barEl.style.setProperty("--sp", p.toFixed(4));
        const active = Math.round(turn);
        if (active !== morph.active || force) {
            morph.active = active;
            const s = skills[active];
            nameEl.textContent = s.dataset.name;
            kindEl.textContent = UI[lang].kind[s.dataset.kind];
            countEl.textContent = `${active + 1} / ${skills.length}`;
            nameEl.classList.remove("swap"); void nameEl.offsetWidth; nameEl.classList.add("swap");
        }
    }

    function skillsStep(now) {                                        // follows the scroll position softly
        const dt = Math.min((now - morph.last) / 1000, 0.05);
        morph.last = now;
        morph.now += (morph.goal - morph.now) * (1 - Math.exp(-9 * dt));
        if (Math.abs(morph.goal - morph.now) < 0.0004) morph.now = morph.goal;
        drawSkills();
        morph.frame = morph.now === morph.goal ? 0 : requestAnimationFrame(skillsStep);
    }

    function updateSkills(force) {
        if (reducedMotion) return;
        const box = skillsSection.getBoundingClientRect();
        const sticky = skillsSection.firstElementChild;
        const stickyTop = parseFloat(getComputedStyle(sticky).top) || 0;
        morph.goal = clamp((stickyTop - box.top) / (box.height - sticky.offsetHeight));
        if (force) { morph.now = morph.goal; drawSkills(true); return; }
        if (!morph.frame && morph.goal !== morph.now) { morph.last = performance.now(); morph.frame = requestAnimationFrame(skillsStep); }
    }

    measureSkills();
    addEventListener("resize", () => { measureSwing(); measureSkills(); updateSkills(true); });
    document.fonts?.ready.then(measureSwing);

    const header = $(".header");
    const progress = $(".progress");
    let ticking = false;
    const onScroll = () => {
        const max = root.scrollHeight - innerHeight;
        progress.style.setProperty("--p", max > 0 ? scrollY / max : 0);
        header.classList.toggle("on-swing", scrollY < first.offsetHeight);   // the stars only twinkle while you see them
        updateSkills();
        pushPhoto();
        startSwing();
        ticking = false;
    };
    addEventListener("scroll", () => {
        if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
    }, { passive: true });

    const links = $$(".nav-links a");
    const page = $(".page");
    const markLink = (id) => links.forEach((a) => a.classList.toggle("active", a.hash === "#" + id));
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting && entry.target !== page) markLink(entry.target.id);
            if (!entry.isIntersecting && entry.target === page) markLink("");    // back on the first page
        });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((a) => { const s = $(a.hash); if (s) sectionObserver.observe(s); });
    sectionObserver.observe(page);


    const revealObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("in");
            $$("[data-count]", entry.target).forEach(countUp);
            obs.unobserve(entry.target);
        });
    }, { threshold: 0.12 });
    $$(".reveal").forEach((el) => revealObserver.observe(el));

    function countUp(el) {
        if (el.dataset.done) return;
        el.dataset.done = "1";
        const target = parseFloat(el.dataset.count);
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        const suffix = el.dataset.suffix || "";
        if (reducedMotion) { el.textContent = target.toFixed(decimals) + suffix; return; }
        const start = performance.now();
        const step = (now) => {
            const t = Math.min((now - start) / 1400, 1);
            el.textContent = (target * (1 - Math.pow(1 - t, 3))).toFixed(decimals) + suffix;
            if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }


    if (finePointer && !reducedMotion) {
     
        $$(".magnetic").forEach((el) => {
            el.addEventListener("pointermove", (e) => {
                const r = el.getBoundingClientRect();
                el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
            });
            el.addEventListener("pointerleave", () => { el.style.transform = ""; });
        });

       
        $$(".tilt").forEach((card) => {
            card.addEventListener("pointermove", (e) => {
                const r = card.getBoundingClientRect();
                const px = (e.clientX - r.left) / r.width - 0.5;
                const py = (e.clientY - r.top) / r.height - 0.5;
                card.style.transform = `perspective(900px) rotateX(${-py * 6}deg) rotateY(${px * 8}deg) translateY(-4px)`;
            });
            card.addEventListener("pointerleave", () => { card.style.transform = ""; });
        });
    }

    /* Projects: a click opens a pop-up. It grows out of the card, blurry at first */
    const popup = $(".popup");
    let popupFrom = null;
    const popupStart = () => {                                         // where the card is, seen from the pop-up
        const a = popupFrom.getBoundingClientRect(), b = popup.getBoundingClientRect();
        const size = a.width / b.width;
        return { transform: `translate(${a.left + a.width / 2 - b.left - b.width / 2}px, ${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${size})`, filter: "blur(14px)", opacity: 0 };
    };
    const openPopup = (card) => {
        popupFrom = card;
        popup.className = "popup " + [...card.classList].find((name) => name.startsWith("is-"));
        const photo = $(".shot img", card), img = $(".popup-shot img", popup);
        img.src = photo.currentSrc || photo.src;
        $("#popup-name").textContent = $(".project-name", card).textContent;
        $(".popup-details").innerHTML = $(".details", card).innerHTML;
        $(".popup-link").hidden = !card.href;
        if (card.href) $(".popup-link").href = card.href;
        $(".popup-lock").hidden = Boolean(card.href);
        root.style.setProperty("--bar", innerWidth - root.clientWidth + "px");   // the page does not jump when its scroll bar goes
        root.classList.add("has-popup");
        popup.showModal();
        popup.scrollTop = 0;
        if (!reducedMotion) popup.animate([popupStart(), { transform: "none", filter: "blur(0)", opacity: 1 }], { duration: 600, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
    };
    const closePopup = () => {
        if (reducedMotion) return popup.close();
        popup.animate([{ transform: "none", filter: "blur(0)", opacity: 1 }, popupStart()], { duration: 300, easing: "ease-in", fill: "forwards" }).onfinish = (e) => { popup.close(); e.target.cancel(); };
    };
    $$(".project").forEach((card) => card.addEventListener("click", (e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;              // "open in a new tab" still works
        e.preventDefault();
        openPopup(card);
    }));
    popup.addEventListener("cancel", (e) => { e.preventDefault(); closePopup(); });
    popup.addEventListener("close", () => root.classList.remove("has-popup"));
    popup.addEventListener("click", (e) => { if (e.target === popup || e.target.closest(".popup-close")) closePopup(); });   // next to the card, or the button

    $$(".ripple").forEach((btn) => {
        btn.addEventListener("pointerdown", (e) => {
            const r = btn.getBoundingClientRect();
            const d = Math.max(r.width, r.height);
            const wave = document.createElement("span");
            wave.className = "wave";
            wave.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
            btn.appendChild(wave);
            wave.addEventListener("animationend", () => wave.remove());
        });
    });

    const toast = $(".toast");
    let toastTimer;
    $$("[data-copy]").forEach((el) => {
        el.addEventListener("click", () => {
            navigator.clipboard?.writeText(el.dataset.copy).then(() => {
                toast.textContent = UI[lang].copied;
                toast.classList.add("show");
                clearTimeout(toastTimer);
                toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
            }).catch(() => {});
        });
    });

  
    const year = $("[data-year]");
    if (year) year.textContent = new Date().getFullYear();

   
    const TEAM_PROJECTS = 2;                                           // Yamo Drive and Betze-Takt
    fetch("https://api.github.com/users/yvanted17-byte/repos?per_page=100")
        .then((r) => (r.ok ? r.json() : Promise.reject()))
        .then((repos) => {
            const el = $('[data-live="projects"]');
            const own = repos.filter((repo) => !repo.fork && repo.size > 0).length;   // an empty repository is not a project yet
            if (!el || !own) return;
            el.dataset.count = own + TEAM_PROJECTS;
            if (el.dataset.done) el.textContent = el.dataset.count;
        })
        .catch(() => {});

    /* Opening: counter, the project pictures rise, zoom into the middle one, then the page comes out of the blur */
    const intro = $(".intro");
    let opened = false;

    function openPage() {
        if (opened) return;
        opened = true;
        sessionStorage.setItem("opened", "1");
        root.classList.replace("is-loading", "is-opening");
        setTimeout(() => { intro.remove(); root.classList.remove("is-opening"); }, 950);
        pend.open = true;
        startSwing();
    }

    function playIntro() {
        const grid = $(".intro-grid"), count = $(".intro-count");
        const pictures = $$(".shot img").map((img) => img.src);
        const resize = (src, w, h) => src.replace("w=1200&h=750", `w=${w}&h=${h}`);
        const small = innerWidth < 560;
        const cols = small ? 3 : 5;
        const rows = 2 * Math.ceil(innerHeight / (innerWidth * (small ? 0.76 : 0.324)) + 0.2) + 1;
        const midCol = (cols - 1) / 2, midRow = (rows - 1) / 2;
        for (let c = 0; c < cols; c++) {
            const col = document.createElement("div");
            col.className = "intro-col";
            for (let r = 0; r < rows; r++) {
                const middle = c === midCol && r === midRow;
                const img = new Image();
                img.alt = "";
                const pick = ((c - midCol) * 3 + (r - midRow) * 2 + 10 * pictures.length) % pictures.length;
                img.src = middle ? resize(pictures[0], 1920, 1200) : resize(pictures[pick], 640, 400);
                col.append(img);
            }
            grid.append(col);
        }

        let loaded = 0;
        pictures.forEach((src) => {
            const img = new Image();
            img.src = resize(src, 640, 400);
            img.decode().then(() => { loaded++; }, () => {});
        });

        const start = performance.now();
        const load = (now) => {
            if (opened) return;
            const part = clamp(Math.min((now - start) / 900, loaded / pictures.length));
            count.textContent = Math.round(part * 100) + "%";
            if (part >= 1 || (now - start > 3500 && loaded > 3)) return rise();
            if (now - start > 4000) return openPage();                  // very slow internet: don't let people wait
            requestAnimationFrame(load);
        };
        const rise = () => {
            const move = (el, frames, options) => el.animate(frames, { fill: "both", ...options });
            move(count, [{ transform: "none", opacity: 1 }, { transform: "translateY(-22vh)", opacity: 0 }], { duration: 550, easing: "ease-in" });
            [...grid.children].forEach((col, c) => {
                move(col, [{ transform: "translateY(calc(55vh + 50%))" }, { transform: "translateY(0)" }],
                    { duration: 1350, delay: 100 + Math.abs(c - midCol) * 110, easing: "cubic-bezier(0.16, 0.9, 0.24, 1)" });
            });
            const tile = grid.children[midCol].children[midRow];
            const zoom = 1.03 * Math.max(innerWidth / tile.offsetWidth, innerHeight / tile.offsetHeight);
            move(grid, [{ transform: "scale(1)" }, { transform: `scale(${zoom})` }], { duration: 1300, delay: 950, easing: "cubic-bezier(0.72, 0, 0.18, 1)" });
            setTimeout(openPage, 2050);
        };
        requestAnimationFrame(load);
        ["pointerdown", "keydown", "wheel", "touchmove"].forEach((type) => addEventListener(type, openPage, { once: true, passive: true }));
    }

    applyLang(lang);
    pend.angle = -pend.max;                                           // starts on the left, with the question in full view
    drawSwing();
    if (root.classList.contains("is-loading")) playIntro();
    else intro.remove();
    onScroll();
})();
