declare const Alpine: {
  data: (name: string, callback: () => Record<string, unknown>) => void;
};

(() => {
  const storedTheme = localStorage.getItem("theme");
  if (storedTheme) {
    document.documentElement.classList.add(`theme--${storedTheme}`);
  }
})();

document.addEventListener("alpine:init", () => {
  Alpine.data("siteTheme", () => ({
    selectedTech: [],
    theme: "default",
    themes: ["blue", "red", "yellow", "pink", "dark", "franz"],
    handleClick() {
      const newTheme = this.pickRandomTheme();
      this.theme = newTheme;
      localStorage.setItem("theme", newTheme);
    },
    pickRandomTheme() {
      if (this.themes.length < 2) {
        return this.theme;
      }

      let candidate = this.theme;
      while (candidate === this.theme) {
        const index = Math.floor(Math.random() * this.themes.length);
        candidate = this.themes[index];
      }

      return candidate;
    },
    init() {
      // Remove any preloaded theme class so Alpine controls theme classes consistently.
      const classes = [...document.documentElement.classList].filter(
        (className) => !className.startsWith("theme--")
      );
      document.documentElement.className = classes.join(" ");

      const stored = localStorage.getItem("theme");
      if (stored && this.themes.includes(stored)) {
        this.theme = stored;
      }
    },
  }));
});
