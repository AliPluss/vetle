(() => {
  const pages = Array.from(document.querySelectorAll('.page'));
  const links = Array.from(document.querySelectorAll('.nav-link'));

  function setActive(route){
    pages.forEach(p => p.classList.toggle('active', p.dataset.page === route));
    links.forEach(a => a.classList.toggle('active', a.dataset.route === route));
  }

  function currentRoute(){
    const h = (location.hash || '#home').replace('#','').trim();
    const allowed = new Set(['home','cv','prosjekter','kontakt']);
    return allowed.has(h) ? h : 'home';
  }

  function handleRoute(){
    setActive(currentRoute());
  }

  window.addEventListener('hashchange', handleRoute);

  // smooth initial load
  if(!location.hash){
    location.hash = '#home';
  }
  handleRoute();

  // project filter chips (optional)
  const chips = Array.from(document.querySelectorAll('.chip'));
  const projectCards = Array.from(document.querySelectorAll('.project'));

  function setFilter(filter){
    chips.forEach(c => c.classList.toggle('is-active', c.dataset.filter === filter));
    projectCards.forEach(card => {
      const tags = (card.dataset.tags || '').split(/\s+/).filter(Boolean);
      const show = (filter === 'alle') || tags.includes(filter);
      card.style.display = show ? '' : 'none';
    });
  }

  chips.forEach(chip => {
    chip.addEventListener('click', () => setFilter(chip.dataset.filter));
  });

})();

// Existing button (optional)
function login(){
  alert('Login-klikk (demo).');
}

function fakeSend(){
  alert('Takk! Meldingen er sendt (demo).');
}
