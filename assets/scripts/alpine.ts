declare const Alpine: {
  data: (name: string, callback: () => Record<string, unknown>) => void;
};

const SVG_NS = "http://www.w3.org/2000/svg";
const RULE_CONNECTOR_ID = "rules-connector";

function ensureRulesSvg(section: HTMLElement): SVGSVGElement {
  const existing = section.querySelector<SVGSVGElement>(`#${RULE_CONNECTOR_ID}`);
  if (existing) {
    return existing;
  }

  const svg = document.createElementNS(SVG_NS, "svg");
  svg.id = RULE_CONNECTOR_ID;
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute(
    "style",
    "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;overflow:visible;"
  );

  section.prepend(svg);
  return svg;
}

function drawRuleConnectors(): void {
  const section = document.querySelector<HTMLElement>("[data-rules-section]");
  if (!section) {
    return;
  }

  const ruleElements = Array.from(
    section.querySelectorAll<HTMLElement>("[data-rule-item]")
  );
  const svg = ensureRulesSvg(section);
  const requiredPaths = Math.max(ruleElements.length - 1, 0);

  while (svg.childElementCount < requiredPaths) {
    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "2");
    path.setAttribute("stroke-opacity", "0.35");
    svg.append(path);
  }

  while (svg.childElementCount > requiredPaths) {
    svg.lastElementChild?.remove();
  }

  if (requiredPaths === 0) {
    svg.setAttribute("viewBox", "0 0 0 0");
    return;
  }

  const sectionRect = section.getBoundingClientRect();
  const width = Math.max(Math.ceil(sectionRect.width), 1);
  const height = Math.max(Math.ceil(sectionRect.height), 1);

  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.setAttribute("width", `${width}`);
  svg.setAttribute("height", `${height}`);

  for (let index = 0; index < requiredPaths; index += 1) {
    const startRect = ruleElements[index].getBoundingClientRect();
    const endRect = ruleElements[index + 1].getBoundingClientRect();

    const x1 = startRect.left + startRect.width / 2 - sectionRect.left;
    const y1 = startRect.top + startRect.height / 2 - sectionRect.top;
    const x2 = endRect.left + endRect.width / 2 - sectionRect.left;
    const y2 = endRect.top + endRect.height / 2 - sectionRect.top;
    const dx = Math.max(Math.abs(x2 - x1) * 0.5, 48);

    const pathDefinition = `M ${x1},${y1} C ${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`;
    const path = svg.children[index] as SVGPathElement;
    path.setAttribute("d", pathDefinition);
  }
}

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

  Alpine.data("homeHero", () => ({
    scrolled: 0,
    headerScrollPerc: 0,
    toTop: 218.5,
    resizeRaf: 0,
    handleScroll() {
      this.setScrollPerc();
    },
    handleResize() {
      if (this.resizeRaf) {
        window.cancelAnimationFrame(this.resizeRaf);
      }
      this.resizeRaf = window.requestAnimationFrame(() => {
        drawRuleConnectors();
      });
    },
    setScrollPerc() {
      const top = this.$root.getBoundingClientRect().top;
      if (top < -this.toTop) {
        return;
      }
      this.headerScrollPerc = top / 1.2;
    },
    init() {
      this.toTop = window.pageYOffset + this.$root.getBoundingClientRect().top;
      this.setScrollPerc();
      drawRuleConnectors();
      window.requestAnimationFrame(() => drawRuleConnectors());
      window.addEventListener("resize", () => this.handleResize());
    },
  }));
});
