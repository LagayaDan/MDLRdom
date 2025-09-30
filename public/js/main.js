const navToggleBtn = document.querySelector('.nav-toggle');
const navLinksMenu = document.querySelector('header nav');

navToggleBtn.addEventListener('click', () => {
  navLinksMenu.classList.toggle('nav-open');
});
