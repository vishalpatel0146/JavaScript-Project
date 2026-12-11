document.addEventListener("DOMContentLoaded", () => {
  const themeButton = document.getElementById("themeToggle");
  const languageSelect = document.getElementById("languageSelect");
  const savedTheme = RailStorage.get("railconnect-theme", "dark");
  const savedLanguage = RailStorage.get("railconnect-language", "en");

  function applyTheme(theme) {
    const selected = theme === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = selected;
    themeButton.textContent = selected === "dark" ? "☼" : "☾";
    themeButton.setAttribute("aria-label", selected === "dark" ? "Switch to light theme" : "Switch to dark theme");
    document.querySelector('meta[name="theme-color"]').content = selected === "dark" ? "#0b1220" : "#f5f7fb";
    RailStorage.set("railconnect-theme", selected);
  }

  applyTheme(savedTheme);
  languageSelect.value = translations[savedLanguage] ? savedLanguage : "en";
  setLanguage(languageSelect.value);
  languageSelect.addEventListener("change", () => setLanguage(languageSelect.value));
  themeButton.addEventListener("click", () => {
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });

  initTrainSearch();
  document.getElementById("currentYear").textContent = new Date().getFullYear();

  document.querySelectorAll(".mobile-bottom-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      document.querySelectorAll(".mobile-bottom-nav a").forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
    });
  });
});
