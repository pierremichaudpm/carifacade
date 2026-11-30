'use strict';
(() => {
  const film = document.getElementById('film');
  const choices = document.querySelectorAll('[data-film]');
  choices.forEach(button => {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') !== 'true') {
        const path = 'assets/videos/' + button.dataset.film;
        const version = button.dataset.version ? '?v=' + button.dataset.version : '';
        film.poster = path + '.jpg' + version;
        film.src = path + '.mp4' + version;
        film.setAttribute('aria-label', button.innerText.replace(/\s+/g, ' '));
        choices.forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
      }
      film.play().catch(() => { /* Native controls remain available if playback is interrupted. */ });
    });
  });
})();
