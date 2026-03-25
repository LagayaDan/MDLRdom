(() => {
  const CONTINENT_GROUPS = {
    asia: [
      "AE", "AF", "AM", "AZ", "BD", "BN", "BT", "CN", "CY", "GE", "ID", "IL", "IN",
      "IQ", "IR", "JO", "JP", "KG", "KH", "KP", "KR", "KW", "KZ", "LA", "LB", "LK",
      "MM", "MN", "MY", "NP", "OM", "PH", "PK", "PS", "QA", "SA", "SY", "TH", "TJ",
      "TL", "TM", "TR", "TW", "UZ", "VN", "YE"
    ],
    africa: [
      "AO", "BF", "BI", "BJ", "BW", "CD", "CF", "CG", "CI", "CM", "DJ", "DZ", "EG",
      "EH", "ER", "ET", "GA", "GH", "GM", "GN", "GQ", "GW", "KE", "LR", "LS", "LY",
      "MA", "MG", "ML", "MR", "MW", "MZ", "NA", "NE", "NG", "RW", "SD", "SL", "SN",
      "SO", "SS", "SZ", "TD", "TG", "TN", "TZ", "UG", "ZA", "ZM", "ZW"
    ],
    "north-america": [
      "BS", "BZ", "CA", "CR", "CU", "DO", "GL", "GT", "HN", "HT", "JM", "MX", "NI",
      "PA", "PR", "SV", "TT", "US"
    ],
    "south-america": [
      "AR", "BO", "BR", "CL", "CO", "EC", "FK", "GF", "GY", "PE", "PY", "SR", "UY",
      "VE"
    ],
    antarctica: [
      "TF"
    ],
    europe: [
      "AL", "AT", "BA", "BE", "BG", "BY", "CH", "CZ", "DE", "DK", "EE", "ES", "FI",
      "FR", "GB", "GR", "HR", "HU", "IE", "IS", "IT", "LT", "LU", "LV", "MD", "ME",
      "MK", "NL", "NO", "PL", "PT", "RO", "RS", "RU", "SE", "SI", "SJ", "SK", "UA",
      "XK"
    ],
    australia: [
      "AU", "FJ", "NC", "NZ", "PG", "SB", "VU"
    ]
  };

  function buildContinentLookup() {
    const lookup = new Map();
    Object.entries(CONTINENT_GROUPS).forEach(([continent, countries]) => {
      countries.forEach((code) => lookup.set(code, continent));
    });
    return lookup;
  }

  const CONTINENT_BY_COUNTRY = buildContinentLookup();
  const CONTINENT_LINKS = {
    asia: "asia.html",
    africa: "africa.html",
    "north-america": "north-america.html",
    "south-america": "south-america.html",
    europe: "europe.html",
    australia: "australia.html",
    antarctica: "antarctica.html"
  };
  const CONTINENT_LABELS = {
    asia: "Asia",
    africa: "Africa",
    "north-america": "North America",
    "south-america": "South America",
    europe: "Europe",
    australia: "Australia",
    antarctica: "Antarctica"
  };

  function applyContinentClasses(root) {
    const paths = (root || document).querySelectorAll("svg.ag-canvas_svg path[id]");
    if (!paths.length) return;

    paths.forEach((path) => {
      const continent = CONTINENT_BY_COUNTRY.get(path.id);
      path.classList.add("continent");

      if (continent) {
        path.classList.add(`continent-${continent}`);
        path.setAttribute("data-continent", continent);
        path.setAttribute("data-continent-label", CONTINENT_LABELS[continent] || continent);
      } else {
        path.classList.add("continent-unknown");
      }

      if (!path.dataset.clickBound) {
        path.addEventListener("click", () => {
          const selected = path.getAttribute("data-continent");
          if (!selected) return;
          document
            .querySelectorAll("svg.ag-canvas_svg path.continent-selected")
            .forEach((el) => el.classList.remove("continent-selected"));
          path.classList.add("continent-selected");
          const target = CONTINENT_LINKS[selected];
          if (target) {
            window.location.href = target;
          }
        });
        path.dataset.clickBound = "true";
      }
    });
  }

  function ensureTooltip(container) {
    if (!container) return null;
    let tooltip = container.querySelector(".continent-tooltip");
    if (!tooltip) {
      tooltip = document.createElement("div");
      tooltip.className = "continent-tooltip";
      tooltip.setAttribute("aria-hidden", "true");
      container.appendChild(tooltip);
    }
    return tooltip;
  }

  function positionTooltip(tooltip, container, event) {
    if (!tooltip || !container || !event) return;
    const rect = container.getBoundingClientRect();
    const offsetX = 12;
    const offsetY = 14;
    const x = event.clientX - rect.left + offsetX;
    const y = event.clientY - rect.top - offsetY;
    tooltip.style.transform = `translate(${x}px, ${y}px)`;
  }

  function bindContinentHover(root) {
    const container = document.getElementById("map-container");
    if (!container) return;
    const tooltip = ensureTooltip(container);
    const paths = (root || document).querySelectorAll("svg.ag-canvas_svg path.continent");
    if (!paths.length || !tooltip) return;

    paths.forEach((path) => {
      if (path.dataset.hoverBound) return;
      path.addEventListener("mouseenter", (event) => {
        const label = path.getAttribute("data-continent-label");
        if (!label) return;
        tooltip.textContent = label;
        tooltip.classList.add("is-visible");
        tooltip.setAttribute("aria-hidden", "false");
        positionTooltip(tooltip, container, event);
      });
      path.addEventListener("mousemove", (event) => {
        positionTooltip(tooltip, container, event);
      });
      path.addEventListener("mouseleave", () => {
        tooltip.classList.remove("is-visible");
        tooltip.setAttribute("aria-hidden", "true");
      });
      path.dataset.hoverBound = "true";
    });
  }

  function observeMapContainer() {
    const container = document.getElementById("map-container");
    if (!container) return;

    const observer = new MutationObserver(() => {
      applyContinentClasses(container);
      centerContinentGroups(container);
      bindContinentHover(container);
    });
    observer.observe(container, { childList: true, subtree: true });
  }

  function centerContinentGroups(root) {
    const svgs = (root || document).querySelectorAll("svg.ag-canvas_svg");
    if (!svgs.length) return;

    svgs.forEach((svg) => {
      const continent = svg.querySelector("g.continent");
      if (!continent || continent.dataset.centered === "true") return;

      const bbox = continent.getBBox();
      const viewBox = svg.viewBox && svg.viewBox.baseVal;
      if (!viewBox || !viewBox.width || !viewBox.height) return;

      const centerX = viewBox.x + viewBox.width / 2;
      const centerY = viewBox.y + viewBox.height / 2;
      const continentCenterX = bbox.x + bbox.width / 2;
      const continentCenterY = bbox.y + bbox.height / 2;
      const dx = centerX - continentCenterX;
      const dy = centerY - continentCenterY;

      if (Math.abs(dx) < 0.01 && Math.abs(dy) < 0.01) {
        continent.dataset.centered = "true";
        return;
      }

      continent.setAttribute("transform", `translate(${dx.toFixed(2)} ${dy.toFixed(2)})`);
      continent.dataset.centered = "true";
    });
  }

  function init() {
    applyContinentClasses(document);
    centerContinentGroups(document);
    bindContinentHover(document);
    observeMapContainer();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

const CONTINENT_LINKS = {
  asia: "asia.html",
  africa: "africa.html",
  "north-america": "north-america.html",
  "south-america": "south-america.html",
  europe: "europe.html",
  australia: "australia.html",
  antarctica: "antarctica.html"
};

function enableContinentClicks(root) {
  const paths = (root || document).querySelectorAll("svg.ag-canvas_svg path[id]");
  paths.forEach((path) => {
    const continent = path.getAttribute("data-continent");
    if (!continent) return;

    path.style.cursor = "pointer";
    path.addEventListener("click", () => {
      const url = CONTINENT_LINKS[continent];
      if (url) window.location.href = url;
    });
  });
}
