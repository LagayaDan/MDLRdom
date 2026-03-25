(() => {
  const ASIA_COUNTRIES = new Set([
    "AE", "AF", "AM", "AZ", "BD", "BN", "BT", "CN", "CY", "GE", "ID", "IL", "IN",
    "IQ", "IR", "JO", "JP", "KG", "KH", "KP", "KR", "KW", "KZ", "LA", "LB", "LK",
    "MM", "MN", "MY", "NP", "OM", "PH", "PK", "PS", "QA", "SA", "SY", "TH", "TJ",
    "TL", "TM", "TR", "TW", "UZ", "VN", "YE"
  ]);

  function showAsiaOnly(container) {
    const paths = container.querySelectorAll("svg.ag-canvas_svg path[id]");
    if (!paths.length) return;

    paths.forEach((path) => {
      if (!ASIA_COUNTRIES.has(path.id)) {
        path.style.display = "none";
        return;
      }

      path.classList.add("continent", "continent-asia");
      path.setAttribute("data-continent", "asia");
    });
  }

  function centerAsiaMap(scope = document) {
    const svg = scope.querySelector("svg.ag-canvas_svg");
    if (!svg) return;

    const continent = svg.querySelector("g.continent");
    if (!continent) return;

    const layer = svg.querySelector("g.asia-map-layer") || continent;
    const bbox = continent.getBBox();
    const viewBox = svg.viewBox && svg.viewBox.baseVal;

    if (!viewBox || !viewBox.width || !viewBox.height) return;

    const centerX = viewBox.x + viewBox.width / 2;
    const centerY = viewBox.y + viewBox.height / 2;
    const continentCenterX = bbox.x + bbox.width / 2;
    const continentCenterY = bbox.y + bbox.height / 2;
    const dx = centerX - continentCenterX;
    const dy = centerY - continentCenterY;

    layer.setAttribute("transform", `translate(${dx.toFixed(2)} ${dy.toFixed(2)})`);
  }

  function loadAsiaMap() {
    const container = document.getElementById("asia-map-container");
    if (!container) return;

    fetch("map.html")
      .then((response) => {
        if (!response.ok) throw new Error("Map failed to load");
        return response.text();
      })
      .then((html) => {
        container.innerHTML = html;
        showAsiaOnly(container);
        centerAsiaMap(container);
        addPinLabels(container);
      })
      .catch((error) => console.error("Error loading map:", error));
  }

  function formatPinLabel(rawLabel, fallback) {
    if (rawLabel) {
      return rawLabel.replace(/\s+hub$/i, "").trim();
    }
    return fallback || "";
  }

  function addPinLabels(scope = document) {
    const pins = scope.querySelectorAll("svg.ag-canvas_svg .asia-map-pin");
    if (!pins.length) return;

    pins.forEach((pin) => {
      if (pin.querySelector(".pin-bubble")) return;
      const rawLabel = pin.getAttribute("data-label") || pin.getAttribute("aria-label");
      const fallback = pin.getAttribute("data-country") || "";
      const label = formatPinLabel(rawLabel, fallback);
      if (!label) return;

      const core = pin.querySelector(".pin-core") || pin.querySelector("circle");
      let cx = 0;
      let cy = 0;

      if (core) {
        cx = parseFloat(core.getAttribute("cx")) || 0;
        cy = parseFloat(core.getAttribute("cy")) || 0;
      } else {
        const bbox = pin.getBBox();
        cx = bbox.x + bbox.width / 2;
        cy = bbox.y + bbox.height / 2;
      }

      const bubble = document.createElementNS("http://www.w3.org/2000/svg", "g");
      bubble.setAttribute("class", "pin-bubble");

      const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
      text.setAttribute("class", "pin-bubble__text");
      text.setAttribute("x", cx);
      text.setAttribute("y", cy - 18);
      text.setAttribute("text-anchor", "middle");
      text.setAttribute("dominant-baseline", "middle");
      text.textContent = label;

      bubble.appendChild(text);
      pin.appendChild(bubble);

      const bbox = text.getBBox();
      const padX = 6;
      const padY = 3;
      const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      rect.setAttribute("class", "pin-bubble__bg");
      rect.setAttribute("x", bbox.x - padX);
      rect.setAttribute("y", bbox.y - padY);
      rect.setAttribute("width", bbox.width + padX * 2);
      rect.setAttribute("height", bbox.height + padY * 2);
      rect.setAttribute("rx", "6");
      rect.setAttribute("ry", "6");

      bubble.insertBefore(rect, text);
    });
  }


  function normalizeImageAlt(filename, fallback) {
    if (!filename) return fallback;
    const base = filename.replace(/\.[^/.]+$/, "");
    const cleaned = base.replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
    return cleaned ? cleaned : fallback;
  }

  function normalizeDirectoryHref(href) {
    if (!href) return "";
    let cleaned = href.replace(/\\/g, "/").split("?")[0];
    const publicIndex = cleaned.toLowerCase().lastIndexOf("/public/");
    if (publicIndex !== -1) {
      cleaned = cleaned.slice(publicIndex + "/public/".length);
    }
    const imgIndex = cleaned.toLowerCase().indexOf("/img/");
    if (imgIndex !== -1) {
      cleaned = cleaned.slice(imgIndex + 1);
    }
    return cleaned.replace(/^\.?\//, "");
  }

  function normalizeImageSrc(src) {
    if (!src) return "";
    let cleaned = String(src).replace(/\\/g, "/").split("?")[0];
    const publicIndex = cleaned.toLowerCase().lastIndexOf("/public/");
    if (publicIndex !== -1) {
      cleaned = cleaned.slice(publicIndex + "/public/".length);
    }
    const imgIndex = cleaned.toLowerCase().indexOf("/img/");
    if (imgIndex !== -1) {
      cleaned = cleaned.slice(imgIndex + 1);
    }
    cleaned = cleaned.replace(/^\.?\//, "");
    return cleaned;
  }

  async function loadImagesFromManifest(manifestPath) {
    try {
      const response = await fetch(manifestPath);
      if (!response.ok) return [];
      const data = await response.json();
      if (!data || !Array.isArray(data.images)) return [];
      return data.images
        .map((src) => normalizeImageSrc(src))
        .filter((src) => /\.(jpe?g|png|webp|gif)$/i.test(src));
    } catch (error) {
      console.warn("Gallery manifest read failed:", error);
      return [];
    }
  }

  async function loadImagesFromDirectory(directory) {
    try {
      const response = await fetch(directory);
      if (!response.ok) return [];
      const text = await response.text();
      const baseUrl = new URL(directory, window.location.href);
      const matches = Array.from(text.matchAll(/href="([^"]+)"/g));
      const images = matches
        .map((match) => normalizeDirectoryHref(match[1]))
        .filter((href) => href && !href.endsWith("/"))
        .filter((href) => !href.includes(".."))
        .filter((href) => /\.(jpe?g|png|webp|gif)$/i.test(href))
        .map((href) => normalizeImageSrc(new URL(href, baseUrl).pathname));

      return Array.from(new Set(images)).sort();
    } catch (error) {
      console.warn("Gallery directory read failed:", error);
      return [];
    }
  }

  const COUNTRY_FOLDERS = {
    AE: "uae",
    MY: "malaysia",
    TH: "thailand",
    SG: "singapore",
    CH: "china",
    KR: "korea",
    VN: "vietnam",
    KH: "cambodia",
    ID: "indonesia"
  };

  async function openGallery(country, hubLabel = "") {
    const modal = document.getElementById("uae-gallery-modal");
    if (!modal) return;

    modal.setAttribute("aria-hidden", "false");
    modal.classList.add("is-open");

    const eyebrow = modal.querySelector(".uae-gallery-header .eyebrow");
    const grid = modal.querySelector("#uae-gallery-grid");


    if (eyebrow) {
      eyebrow.textContent = hubLabel || "Hub";
    }

    if (grid) {
      const folderNameRaw = COUNTRY_FOLDERS[country] || country || "unknown";
      const folderName = String(folderNameRaw).toLowerCase();
      const manifestPath = `img/asia/${folderName}/manifest.json`;
      const manifestImages = await loadImagesFromManifest(manifestPath);
      const dirImages = manifestImages.length
        ? manifestImages
        : await loadImagesFromDirectory(`img/asia/${folderName}/`);
      const images = dirImages.map((src) => ({
        src,
        alt: normalizeImageAlt(
          src.split("/").pop(),
          `${folderName} logistics highlight`
        )
      }));

      grid.innerHTML = images
        .map(
          (image) =>
            `<figure><img src="${image.src}" alt="${image.alt}" loading="lazy"></figure>`
        )
        .join("");
    }
  }

  function closeGallery() {
    const modal = document.getElementById("uae-gallery-modal");
    if (!modal) return;

    modal.setAttribute("aria-hidden", "true");
    modal.classList.remove("is-open");
  }

  function bindGalleryEvents() {
    document.addEventListener("click", (event) => {
      const pin = event.target.closest(".asia-map-pin");
      if (pin) {
        const country = pin.getAttribute("data-country");
        const hubLabel = pin.getAttribute("aria-label") || "";
        openGallery(country, hubLabel);
        return;
      }

      if (event.target.matches("[data-close=\"true\"]")) {
        closeGallery();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeGallery();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      loadAsiaMap();
      centerAsiaMap();
      addPinLabels();
      bindGalleryEvents();
    });
  } else {
    loadAsiaMap();
    centerAsiaMap();
    addPinLabels();
    bindGalleryEvents();
  }
})();
