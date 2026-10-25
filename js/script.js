/* CHANGEMENT DE LANGUE */

const langButtons = document.querySelectorAll(".lang-btn");

function changeLanguage(lang) {
    // Traduire les éléments sans détruire leur HTML imbriqué
    document.querySelectorAll("[data-fr][data-en]").forEach((element) => {
        const translation = element.getAttribute(`data-${lang}`);

        if (translation !== null) {
            element.textContent = translation;
        }
    });

    // Traduire les placeholders des champs de formulaire
    document.querySelectorAll("[data-placeholder-fr][data-placeholder-en]")
        .forEach((element) => {
            element.placeholder = element.getAttribute(`data-placeholder-${lang}`);
        });

    // Mettre à jour le bouton actif
    langButtons.forEach((button) => {
        button.classList.toggle("active", button.dataset.lang === lang);
    });

    // Mettre à jour la langue du document
    document.documentElement.lang = lang;

    // Mémoriser la langue sélectionnée
    localStorage.setItem("portfolio-language", lang);
}

// Gérer les clics sur FR et EN
langButtons.forEach((button) => {
    button.addEventListener("click", () => {
        changeLanguage(button.dataset.lang);
    });
});

// Restaurer la langue sélectionnée, ou utiliser le français par défaut
const savedLanguage = localStorage.getItem("portfolio-language");
changeLanguage(savedLanguage === "en" ? "en" : "fr");

     //ANIMATIONS AU DÉFILEMENT

const revealElements = document.querySelectorAll(
    ".about, .skills, .journey-section, .projects, .contact, " +
    ".skill-card, .journey-item, .project-card, " +
    ".about-info-card, .contact-info, .contact-form-card"
);

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !reducedMotion) {
    revealElements.forEach((element) => {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });
}

// AMBIENT EFFECTS — AURORA + MOUSE GLOW

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

const supportsHover = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;

if (!document.querySelector(".ambient-effects")) {
    const ambientEffects = document.createElement("div");

    ambientEffects.className = "ambient-effects";
    ambientEffects.setAttribute("aria-hidden", "true");

    ambientEffects.innerHTML = `
        <div class="ambient-aurora"></div>
        <div class="ambient-mouse-glow"></div>
    `;

    document.body.prepend(ambientEffects);
}

// Le halo suit la souris uniquement sur les appareils adaptés.

if (!prefersReducedMotion && supportsHover) {
    let mouseFrame = null;
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 3;

    document.addEventListener("pointermove", (event) => {
        mouseX = event.clientX;
        mouseY = event.clientY;

        if (mouseFrame !== null) {
            return;
        }

        mouseFrame = requestAnimationFrame(() => {
            const effects = document.querySelector(".ambient-effects");

            if (effects) {
                effects.style.setProperty("--mouse-x", `${mouseX}px`);
                effects.style.setProperty("--mouse-y", `${mouseY}px`);
            }

            document.body.classList.add("has-mouse-glow");
            mouseFrame = null;
        });
    }, { passive: true });

    document.addEventListener("pointerleave", () => {
        document.body.classList.remove("has-mouse-glow");
    });
}
