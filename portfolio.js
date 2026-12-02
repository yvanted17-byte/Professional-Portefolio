/* Portfolio interactions: theme, language, navigation, scroll effects, micro-interactions */
(() => {
    const root = document.documentElement;
    const $ = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

    /* =========================================================
       Translations (English is the text written in the HTML)
       ========================================================= */
    const DE = {
        "nav.about": "Über mich",
        "nav.stats": "Statistiken",
        "nav.projects": "Projekte",
        "nav.hackathon": "Hackathon",
        "nav.skills": "Skills",
        "nav.contact": "Kontakt",
        "hero.eyebrow": "Angehender DevOps-Engineer",
        "hero.role": "Sauberer Code &amp; intuitive digitale Erlebnisse",
        "hero.work": "Meine Arbeit ansehen",
        "hero.contact": "Kontakt aufnehmen",
        "about.title": "Über mich",
        "about.school": "RPTU Kaiserslautern · B.Sc. Informatik · 2028",
        "about.p1": "Ich bin ein motivierter Lerner und verbessere mich Schritt für Schritt, jeden Tag. Dieses Portfolio ist Teil dieses Weges: Alles hier habe ich auf Basis eigener Recherche und der Fähigkeiten programmiert, die ich mir unterwegs angeeignet habe.",
        "about.p2": "Ich bin aktives Mitglied von JustCode Kaiserslautern und offen für Praktika und Werkstudentenstellen, um zu lernen, wie professionelle Teams Software entwickeln und ausliefern.",
        "about.quote": "„Schritt für Schritt entwickle ich mich weiter.“",
        "tag.problem": "Problemlösung",
        "tag.clean": "Saubere Architektur",
        "tag.team": "Teamarbeit",
        "tag.open": "Offen für Praktika",
        "exp.title": "Erfahrung",
        "exp.1.when": "Nov. 2026",
        "exp.1.role": "Hackathon-Teilnehmer",
        "exp.1.text": "<strong>42-Hackathon Kaiserslautern</strong> · Betze-Takt, im Zweierteam entwickelt.",
        "exp.2.when": "2026 – heute",
        "exp.2.role": "Aktives Mitglied",
        "exp.2.text": "<strong>JustCode Kaiserslautern</strong> · Coding-Projekte und Frontend-Workshops.",
        "exp.3.role": "Informatikstudent",
        "exp.3.text": "<strong>RPTU Kaiserslautern</strong> · Saubere Architektur, Problemlösung, Grundlagen der Informatik.",
        "stats.title": "GitHub in Zahlen",
        "stats.sub": "Gemessen an meinen Repositories und Teamprojekten · Dez. 2026",
        "stats.commits": "Commits",
        "stats.projects": "Projekte auf GitHub",
        "stats.lines": "Hinzugefügte Zeilen beim Hackathon",
        "stats.hack": "Hackathon",
        "stats.other": "Sonstige",
        "stats.langnote": "Sprachen aller 5 Projekte, Team-Repositories eingeschlossen (Yamo Drive, Betze-Takt).",
        "proj.title": "Projekte",
        "proj.sub": "Repositories, die ich gebaut oder mitentwickelt habe.",
        "proj.0.meta": "Team · 6 Commits · Privates Repository",
        "proj.0.text": "Eine Plattform zur Fahrzeugvermietung für eine Vermietungsagentur in Kamerun, die Flottenverwaltung, Kundenbuchungen, Zahlungen und den Vermietungsbetrieb in einem System vereint. Kunden nutzen eine responsive Website und Android/iOS-Apps, das Personal der Agentur ein Admin-Dashboard.",
        "proj.1.meta": "Team · 18 Commits · Hackathon",
        "proj.1.text": "Entzerrt die Shuttle-Abfahrten nach Spielen am Betzenberg: Vorrang für Fans mit Zug oder eingeschränkter Mobilität, dazu ein Live-Dashboard für Polizei und Stadt.",
        "proj.2.meta": "Solo · 25 Commits",
        "proj.2.text": "Python von null lernen: Skript-Übungen mit Fokus auf Logik und Automatisierung.",
        "proj.3.meta": "JustCode · 22 Commits",
        "proj.3.text": "Übungsbasiertes Frontend-Training von JustCode Kaiserslautern: Layouts, Komponenten und responsive Seiten.",
        "proj.4.meta": "Solo · diese Seite",
        "proj.4.name": "Professionelles Portfolio",
        "proj.4.text": "Die Seite, auf der du gerade bist: helles und dunkles Design, Deutsch und Englisch, Scroll-Animationen und Statistiken aus meinem GitHub.",
        "hack.eyebrow": "42-Hackathon Kaiserslautern · Track 3 · 28. Nov. 2026",
        "hack.lead": "Nach einem Spiel am Betze fahren rund 11.000 Fans gleichzeitig los und warten im Schnitt etwa 32 Minuten auf ein Shuttle. Wir haben eine App gebaut, die die Abfahrten entzerrt.",
        "hack.text": "Gleiche Shuttles, ein Drittel weniger Wartezeit, und Fans mit Vorrang fahren zuerst. Mit einer eigenen Shuttle-Spur sinkt die simulierte Wartezeit auf etwa 7 Minuten.",
        "hack.btn": "Zum Repository",
        "hack.metric": "Minuten durchschnittliche Wartezeit (simuliert)",
        "hack.did": "Mein Beitrag",
        "hack.l1": "Fan-Seite (DE/EN) und Polizei-Dashboard gebaut",
        "hack.l2": "Fan-Tickets live mit den Dashboard-Zahlen verknüpft",
        "hack.l3": "QR-Code-Ablauf und Admin-Login ergänzt",
        "hack.l4": "Der Jury die Fan-Seite der Live-Demo gezeigt",
        "skills.title": "Technische Skills",
        "contact.title": "Lass uns zusammenarbeiten",
        "contact.text": "Du suchst einen Praktikanten, der schnell lernt? Ich bin nur eine Nachricht entfernt. Aktuell lerne ich die Grundlagen von AWS &amp; DevOps.",
        "footer.top": "Nach oben ↑"
    };
    const UI = {
        en: { lang: "Language", light: "Switch to light mode", dark: "Switch to dark mode", menu: "Open menu",
              copied: "Email copied to clipboard", lang_label: "Language", kind: { lang: "Language", framework: "Framework", tool: "Tool" } },
        de: { lang: "Sprache", light: "Zum hellen Modus wechseln", dark: "Zum dunklen Modus wechseln", menu: "Menü öffnen",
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
        updateThemeLabel();
        if (typeof updateSkills === "function") updateSkills(true);
    };

    $$(".lang-switch button").forEach((btn) => {
        btn.addEventListener("click", () => {
            if (btn.dataset.lang === lang) return;
            if (reducedMotion) return applyLang(btn.dataset.lang);
            root.classList.add("i18n-fade");                 // quick fade out, swap text, fade back in
            setTimeout(() => { applyLang(btn.dataset.lang); root.classList.remove("i18n-fade"); }, 250);
        });
    });

    /* =========================================================
       Dark mode (cream white + black)
       ========================================================= */
    const themeBtn = $(".theme-toggle");
    function updateThemeLabel() {
        themeBtn.setAttribute("aria-label", root.dataset.theme === "dark" ? UI[lang].light : UI[lang].dark);
    }
    themeBtn.addEventListener("click", () => {
        root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
        localStorage.setItem("theme", root.dataset.theme);
        updateThemeLabel();
    });

    /* =========================================================
       Mobile menu
       ========================================================= */
    const menuBtn = $(".menu-toggle");
    const navLinks = $(".nav-links");
    const closeMenu = () => { navLinks.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); };
    menuBtn.addEventListener("click", () => {
        const open = navLinks.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(open));
    });
    navLinks.addEventListener("click", (e) => { if (e.target.closest("a")) closeMenu(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

    /* =========================================================
       Skills strip: logos travel left one at a time as you scroll.
       The logo in the centre grows, then shrinks as it leaves.
       ========================================================= */
    const skillsSection = $(".skills");
    const track = $(".skills-track");
    const stage = $(".skills-stage");
    const skills = $$(".skill");
    const nameEl = $(".skill-name");
    const kindEl = $(".skill-kind");
    const countEl = $(".skill-count");
    const barEl = $(".skills-bar");
    let activeIndex = -1;
    let size = 120, gap = 40;

    const measureSkills = () => {
        size = Math.round(Math.max(72, Math.min(150, stage.clientHeight * 0.55, stage.clientWidth * 0.3)));
        gap = Math.round(size * 0.45);
        track.style.setProperty("--size", size + "px");
        track.style.setProperty("--gap", gap + "px");
    };

    function updateSkills(force) {
        if (reducedMotion) return;
        const rect = skillsSection.getBoundingClientRect();
        const sticky = skillsSection.firstElementChild;
        const travel = rect.height - sticky.offsetHeight;
        const stickyTop = parseFloat(getComputedStyle(sticky).top) || 0;
        const p = Math.min(Math.max((stickyTop - rect.top) / travel, 0), 1);
        const pos = p * (skills.length - 1);                      // fractional index at the centre
        const step = size + gap;
        const x = stage.clientWidth / 2 - size / 2 - pos * step;
        track.style.transform = `translate3d(${x}px, 0, 0)`;

        skills.forEach((el, i) => {
            const d = Math.abs(i - pos);                           // distance from the centre, in logos
            const near = Math.max(0, 1 - d);                       // 1 at the centre, 0 one slot away
            const eased = near * near * (3 - 2 * near);           // smoothstep
            el.style.setProperty("--s", (0.55 + eased * 0.95).toFixed(3));
            el.style.setProperty("--o", Math.max(0.5, 1 - d * 0.25).toFixed(3));
            el.style.setProperty("--lift", eased.toFixed(3));
        });

        barEl.style.setProperty("--sp", p.toFixed(4));
        const idx = Math.round(pos);
        if (idx !== activeIndex || force) {
            activeIndex = idx;
            const s = skills[idx];
            nameEl.textContent = s.dataset.name;
            kindEl.textContent = UI[lang].kind[s.dataset.kind];
            countEl.textContent = `${String(idx + 1).padStart(2, "0")} / ${skills.length}`;
            nameEl.classList.remove("swap"); void nameEl.offsetWidth; nameEl.classList.add("swap");
        }
    }

    if (reducedMotion) {
        root.classList.add("static-skills");                     // plain scrollable row instead
    } else {
        measureSkills();
        addEventListener("resize", () => { measureSkills(); updateSkills(true); });
    }

    /* =========================================================
       Hero: the photo grows out of the card while scrolling down
       ========================================================= */
    const hero = $(".hero");
    function updateText() {
        if (reducedMotion) return;
        hero.style.setProperty("--hp", Math.min(scrollY / (hero.offsetHeight * 0.9), 1).toFixed(3));
    }

    /* =========================================================
       Scroll: header state, progress bar, skills strip
       ========================================================= */
    const header = $(".header");
    const progress = $(".progress");
    let ticking = false;
    const onScroll = () => {
        const max = root.scrollHeight - innerHeight;
        progress.style.setProperty("--p", max > 0 ? scrollY / max : 0);
        header.classList.toggle("scrolled", scrollY > 10);
        updateSkills();
        updateText();
        ticking = false;
    };
    addEventListener("scroll", () => {
        if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
    }, { passive: true });

    /* Active nav link for the section in view */
    const links = $$(".nav-links a");
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            links.forEach((a) => a.classList.toggle("active", a.hash === "#" + entry.target.id));
        });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((a) => { const s = $(a.hash); if (s) sectionObserver.observe(s); });

    /* Reveal sections on scroll + start counters and language bar */
    const revealObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("in");
            $$(".lang", entry.target).forEach((l) => l.classList.add("in"));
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

    /* =========================================================
       Hero name: letters rise in one by one
       ========================================================= */
    if (!reducedMotion) {
        let i = 0;
        const splitNode = (node) => {
            [...node.childNodes].forEach((child) => {
                if (child.nodeType === Node.TEXT_NODE) {
                    const frag = document.createDocumentFragment();
                    [...child.textContent].forEach((c) => {
                        const span = document.createElement("span");
                        span.className = "ch";
                        span.style.setProperty("--i", i++);
                        span.textContent = c;
                        frag.appendChild(span);
                    });
                    child.replaceWith(frag);
                } else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== "BR") {
                    splitNode(child);
                }
            });
        };
        $$(".split").forEach((el) => { el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim()); splitNode(el); });
    }

    /* =========================================================
       Pointer interactions (mouse only)
       ========================================================= */
    if (finePointer && !reducedMotion) {
        /* Magnetic buttons */
        $$(".magnetic").forEach((el) => {
            el.addEventListener("pointermove", (e) => {
                const r = el.getBoundingClientRect();
                el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
            });
            el.addEventListener("pointerleave", () => { el.style.transform = ""; });
        });

        /* 3D tilt on project cards */
        $$(".tilt").forEach((card) => {
            card.addEventListener("pointermove", (e) => {
                const r = card.getBoundingClientRect();
                const px = (e.clientX - r.left) / r.width - 0.5;
                const py = (e.clientY - r.top) / r.height - 0.5;
                card.style.transform = `perspective(900px) rotateX(${-py * 6}deg) rotateY(${px * 8}deg) translateY(-4px)`;
            });
            card.addEventListener("pointerleave", () => { card.style.transform = ""; });
        });

        /* Spotlight glow following the pointer */
        $$(".spotlight").forEach((card) => {
            card.addEventListener("pointermove", (e) => {
                const r = card.getBoundingClientRect();
                card.style.setProperty("--mx", `${e.clientX - r.left}px`);
                card.style.setProperty("--my", `${e.clientY - r.top}px`);
            });
        });

        /* Photo parallax */
        const hero = $(".hero");
        const photo = $("[data-parallax]");
        hero.addEventListener("pointermove", (e) => {
            const r = hero.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5;
            const py = (e.clientY - r.top) / r.height - 0.5;
            photo.style.transform = `translate(${px * -18}px, ${py * -12}px)`;
        });
        hero.addEventListener("pointerleave", () => { photo.style.transform = ""; });
    }

    /* Click ripple on buttons (all devices) */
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

    /* Email: copy the address as well as opening the mail app */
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

    /* Footer year */
    const year = $("[data-year]");
    if (year) year.textContent = new Date().getFullYear();

    /* Keep the project count in sync with GitHub (silently keeps the measured value on failure) */
    const TEAM_PROJECTS = 2; // Betze-Takt and Yamo Drive live in teammates' accounts
    fetch("https://api.github.com/users/yvanted17-byte")
        .then((r) => (r.ok ? r.json() : Promise.reject()))
        .then((user) => {
            const el = $('[data-live="projects"]');
            if (el && Number.isFinite(user.public_repos)) {
                el.dataset.count = user.public_repos + TEAM_PROJECTS;
                if (el.dataset.done) el.textContent = el.dataset.count;
            }
        })
        .catch(() => {});

    /* Start */
    applyLang(lang);
    onScroll();
})();
