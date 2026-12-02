const STORAGE_KEY = "site-language";
const LANGS = ["en", "fa"];

export function getInitialLanguage() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (LANGS.includes(saved)) return saved;
    } catch {
    }
    return "en";
}

export function applyLanguage(lang, ui) {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "fa" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((node) => {
        const value = ui[node.dataset.i18n];
        if (value !== undefined) node.textContent = value;
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
        const value = ui[node.dataset.i18nAria];
        if (value !== undefined) node.setAttribute("aria-label", value);
    });

    const toggle = document.querySelector(".lang-toggle");
    if (toggle) {
        toggle.setAttribute("aria-checked", String(lang === "fa"));
        toggle.setAttribute("aria-label", ui.langSwitch);
    }

    const navToggle = document.querySelector(".nav-toggle");
    if (navToggle) {
        navToggle.dataset.labelOpen = ui.openMenu;
        navToggle.dataset.labelClose = ui.closeMenu;
        const open = navToggle.getAttribute("aria-expanded") === "true";
        navToggle.setAttribute("aria-label", open ? ui.closeMenu : ui.openMenu);
    }
}

export function initLanguageToggle(onChange) {
    const toggle = document.querySelector(".lang-toggle");
    if (!toggle) return;

    toggle.addEventListener("click", () => {
        const next = document.documentElement.lang === "fa" ? "en" : "fa";
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch {
        }
        onChange(next);
    });
}