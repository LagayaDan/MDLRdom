(() => {
  const AF_COUNTRIES = new Set([
    "AO", "BF", "BI", "BJ", "BW", "CD", "CF", "CG", "CI", "CM", "DJ", "DZ", "EG",
    "EH", "ER", "ET", "GA", "GH", "GM", "GN", "GQ", "GW", "KE", "LR", "LS", "LY",
    "MA", "MG", "ML", "MR", "MW", "MZ", "NA", "NE", "NG", "RW", "SD", "SL", "SN",
    "SO", "SS", "SZ", "TD", "TG", "TN", "TZ", "UG", "ZA", "ZM", "ZW"
  ]);

  function showAFOnly(container) {
    const paths = container.querySelectorAll("svg.ag-canvas_svg path[id]");
    if (!paths.length) return;

    paths.forEach((path) => {
      if (!AF_COUNTRIES.has(path.id)) {
        path.style.display = "none";
        return;
      }

      path.classList.add("continent", "continent-af");
      path.setAttribute("data-continent", "af");
    });
  }

  function centerAFMap(scope = document) {
    const svg = scope.querySelector("svg.ag-canvas_svg");
    if (!svg) return;

    const continent = svg.querySelector("g.continent");
    if (!continent) return;

    const layer = svg.querySelector("g.af-map-layer") || continent;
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

  function loadAFMap() {
    const container = document.getElementById("af-map-container");
    if (!container) return;

    fetch("map.html")
      .then((response) => {
        if (!response.ok) throw new Error("Map failed to load");
        return response.text();
      })
      .then((html) => {
        container.innerHTML = html;
        showAFOnly(container);
        centerAFMap(container);
      })
      .catch((error) => console.error("Error loading map:", error));
  }

  function openGallery(country) {
    const modal = document.getElementById("uae-gallery-modal");
    if (!modal) return;

    modal.setAttribute("aria-hidden", "false");
    modal.classList.add("is-open");

    const title = modal.querySelector("#uae-gallery-title");
    const grid = modal.querySelector("#uae-gallery-grid");
    const galleries = {
      AE: [
        { src: "img/conso.jpg", alt: "Consolidation shipment" },
        { src: "img/crat.jpg", alt: "Crated cargo preparation" },
        { src: "img/por.jpg", alt: "Port logistics activity" },
        { src: "img/sun.jpg", alt: "Delivery arrival" },
        { src: "img/front.jpg", alt: "Warehouse front" },
        { src: "img/basic.jpg", alt: "Freight documentation" }
      ],
      MY: [
        { src: "img/c1.jpg", alt: "Malaysia cargo arrival" },
        { src: "img/c2.jpg", alt: "Malaysia consolidation" },
        { src: "img/c3.jpg", alt: "Malaysia warehouse handling" },
        { src: "img/t1.jpg", alt: "Malaysia trucking operations" },
        { src: "img/t2.jpg", alt: "Malaysia delivery staging" },
        { src: "img/t3.jpg", alt: "Malaysia dispatch loading" }
      ]
    };

    if (title) {
      title.textContent = country === "AE"
        ? "United Arab Emirates"
        : country === "MY"
          ? "Malaysia"
          : "Transaction Gallery";
    }

    if (grid) {
      const images = galleries[country] || galleries.AE;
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
      const pin = event.target.closest(".af-map-pin");
      if (pin) {
        const country = pin.getAttribute("data-country");
        openGallery(country);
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
      loadAFMap();
      centerAFMap();
      bindGalleryEvents();
    });
  } else {
    loadAFMap();
    centerAFMap();
    bindGalleryEvents();
  }
})();
