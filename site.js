(() => {
    const root = document.documentElement;
    const picker = document.querySelector("#language");
    const title = document.querySelector("title");
    const storageKey = "moneycome-language";
    const languages = ["zh-Hant", "en", "zh-Hans"];
    const labels = { "zh-Hant": "語言", en: "Language", "zh-Hans": "语言" };

    function applyLanguage(language) {
        root.lang = language;
        root.dataset.language = language;
        picker.value = language;
        picker.setAttribute("aria-label", labels[language]);
        document.title = title.getAttribute(`data-title-${language.toLowerCase()}`);
    }

    function browserLanguage() {
        const language = (navigator.language || "").toLowerCase();
        if (/^en(?:-|$)/.test(language)) return "en";
        if (/^zh-(?:hans(?:-|$)|cn(?:-|$)|sg(?:-|$))/.test(language)) return "zh-Hans";
        return "zh-Hant";
    }

    let preferred;
    try {
        preferred = localStorage.getItem(storageKey);
    } catch {
        // Language selection still works when browser storage is unavailable.
    }
    applyLanguage(languages.includes(preferred) ? preferred : browserLanguage());

    picker.addEventListener("change", () => {
        applyLanguage(picker.value);
        try {
            localStorage.setItem(storageKey, picker.value);
        } catch {
            // Keep the current choice for this page.
        }
    });
})();
