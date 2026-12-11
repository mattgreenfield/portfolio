declare const Alpine: {
  data: (name: string, callback: () => Record<string, unknown>) => void;
};

interface SiteTheme {
  theme: string;
  themes: string[];
  $el: HTMLElement;
  $watch: (property: string, callback: (value: string) => void) => void;
}

// Apply the saved theme before Alpine starts, to avoid a flash of the default theme.
(() => {
  const storedTheme = localStorage.getItem("theme");
  if (storedTheme) {
    document.documentElement.classList.add(`theme--${storedTheme}`);
  }
})();

document.addEventListener("alpine:init", () => {
  Alpine.data("siteTheme", () => ({
    theme: "default",
    themes: [] as string[],
    init(this: SiteTheme) {
      // The theme picker radios are the single list of themes.
      this.themes = [...this.$el.querySelectorAll<HTMLInputElement>('input[name="theme"]')].map(
        (input) => input.value
      );

      // Remove any preloaded theme class so Alpine controls theme classes consistently.
      const classes = [...document.documentElement.classList].filter(
        (className) => !className.startsWith("theme--")
      );
      document.documentElement.className = classes.join(" ");

      const stored = localStorage.getItem("theme");
      if (stored && this.themes.includes(stored)) {
        this.theme = stored;
      }

      this.$watch("theme", (value) => localStorage.setItem("theme", value));
    },
  }));
});
