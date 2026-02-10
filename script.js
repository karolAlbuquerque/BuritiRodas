/**
 * Buriti Rodas – Site Institucional
 * Menu mobile, rolagem suave e acessibilidade
 */

(function () {
  'use strict';

  const header = document.getElementById('header');
  const nav = document.getElementById('nav');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.querySelectorAll('.nav__link');

  /**
   * Abre/fecha o menu mobile e atualiza aria-expanded
   */
  function toggleMenu() {
    const isOpen = nav.classList.contains('is-open');
    nav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', !isOpen);
    document.body.style.overflow = isOpen ? '' : 'hidden';
  }

  /**
   * Fecha o menu (útil após clicar em um link no mobile)
   */
  function closeMenu() {
    nav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  /**
   * Rolagem suave ao clicar em âncoras (complementa scroll-behavior: smooth do CSS)
   */
  function smoothScrollTo(targetId) {
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Botão hambúrguer: abre/fecha menu
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', toggleMenu);
  }

  // Links do menu: rolagem suave e fecha menu no mobile
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const id = href.slice(1);
        smoothScrollTo(id);
        closeMenu();
      }
    });
  });

  // Fecha menu ao clicar fora (overlay) – opcional: só se quiser overlay
  document.addEventListener('click', function (e) {
    if (nav && nav.classList.contains('is-open') && !nav.contains(e.target) && !menuToggle.contains(e.target)) {
      closeMenu();
    }
  });

  // Tecla Escape fecha o menu
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav && nav.classList.contains('is-open')) {
      closeMenu();
    }
  });
})();
