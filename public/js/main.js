const navToggleBtn = document.querySelector('.nav-toggle');
const navLinksMenu = document.querySelector('header nav');

navToggleBtn.addEventListener('click', () => {
  navLinksMenu.classList.toggle('nav-open');
});

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("map-container");

  if (container) {
    fetch("map.html")
      .then(response => {
        if (!response.ok) throw new Error("Map failed to load");
        return response.text();
      })
      .then(html => {
        container.innerHTML = html;
      })
      .catch(error => console.error("Error loading map:", error));
  }
});
