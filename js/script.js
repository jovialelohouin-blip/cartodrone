const burgerBtn = document.querySelector('.burger-btn');
const mainNav = document.querySelector('.main-nav');

if (burgerBtn && mainNav) {
  burgerBtn.addEventListener('click', () => {
    const estOuvert = mainNav.classList.toggle('ouvert');
    burgerBtn.setAttribute('aria-expanded', estOuvert);
  });
}
