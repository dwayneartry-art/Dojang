// Runs before anything is drawn: the right colours and the room for the clock at the top, from the very first moment.
(() => { const h = document.documentElement; try { h.dataset.theme = (JSON.parse(localStorage.getItem('dj.set')) || {}).dark ? 'dark' : 'light'; } catch {} if (navigator.standalone === true || matchMedia('(display-mode: standalone)').matches) h.classList.add('app'); })();
