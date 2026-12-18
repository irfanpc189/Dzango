const experience = document.querySelector('.experience');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const shared = document.querySelector('[data-shared] img');
function observeTransition(event) {
  const transition = event.viewTransition;
  if (transition) {
    void transition.ready.catch(() => {});
    void transition.updateCallbackDone.catch(() => {});
    void transition.finished.catch(() => {});
  }
}
addEventListener('pageswap', observeTransition);
addEventListener('pagereveal', observeTransition);
if (shared) {
  shared.style.viewTransitionName = 'field-photo';
  try {
    const origin = new URL(sessionStorage.getItem('dzonga-lab-return'), location.origin);
    if (origin.origin === location.origin && /^\/(horizon|archive|expedition)$/.test(origin.pathname)) {
      document.querySelector('#return').href = origin;
    }
  } catch { /* The ordinary return link remains available. */ }
}

if (experience) {
  const form = experience.querySelector('form');
  const camera = experience.querySelector('.camera');
  const records = Array.from(camera.children);
  const choices = Array.from(experience.querySelectorAll('[data-choice]'));
  const steps = Array.from(experience.querySelectorAll('[data-step]'));
  const status = experience.querySelector('[role=status]');
  const horizon = experience.classList.contains('horizon');
  const archive = experience.classList.contains('archive');
  const expedition = !horizon && !archive;
  let results = records;
  let active;
  let animations = [];
  let observer;

  function cancelMotion() {
    for (const animation of animations) animation.cancel();
    animations = [];
  }

  function writeUrl(push) {
    const url = new URL(location.href);
    for (const [key, value] of new FormData(form)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (active) url.searchParams.set('place', active.dataset.id);
    else url.searchParams.delete('place');
    if (url.href !== location.href) history[push ? 'pushState' : 'replaceState'](null, '', url);
  }

  function select(next, { navigate = false, animate = false, historyEntry = false } = {}) {
    const delta = results.indexOf(next) - results.indexOf(active);
    cancelMotion();
    active = next;
    records.forEach(record => {
      const index = results.indexOf(record);
      const offset = index - results.indexOf(active);
      const current = record === active;
      record.hidden = index < 0 || (archive && !current);
      record.inert = horizon && !current;
      record.toggleAttribute('data-active', current);
      record.style.setProperty('--offset', offset);
      record.style.setProperty('--distance', Math.abs(offset));
    });
    choices.forEach(choice => {
      const record = results.find(candidate => candidate.dataset.id === choice.dataset.choice);
      choice.hidden = !record;
      if (record && record === active) choice.setAttribute('aria-current', 'true');
      else choice.removeAttribute('aria-current');
    });
    const index = results.indexOf(active);
    steps[0].disabled = index <= 0;
    steps[1].disabled = index < 0 || index >= results.length - 1;
    status.textContent = active ? (index + 1) + ' / ' + results.length + ' · ' + active.dataset.title : 'No matching landscapes';
    experience.querySelector('.scene').hidden = !active;
    if (archive && active && animate && delta && !reduced.matches) {
      const sign = Math.sign(delta);
      active.dataset.turn = sign < 0 ? 'back' : 'forward';
      animations = [
        active.querySelector('figure').animate([
          { transform: 'translateZ(-160px) rotateY(' + sign * -57 + 'deg)', clipPath: 'inset(0 16% 0 0)' },
          { transform: 'translateZ(0) rotateY(0deg)', clipPath: 'inset(0)' },
        ], { duration: 530, easing: 'cubic-bezier(.2,.75,.25,1)' }),
        active.querySelector('h2').animate([
          { transform: 'translateX(' + sign * 20 + 'px)', clipPath: 'inset(0 25% 0 0)' },
          { transform: 'none', clipPath: 'inset(0)' },
        ], { duration: 360, easing: 'ease-out' }),
      ];
    }
    if (navigate && expedition) active?.scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth' });
    if (historyEntry) writeUrl(true);
  }

  function filter(requested = active?.dataset.id) {
    const values = new FormData(form);
    const query = String(values.get('q') ?? '').trim().toLowerCase();
    const region = values.get('region');
    results = records.filter(record => (!region || record.dataset.state === region) &&
      (record.dataset.title + ' ' + record.dataset.state + ' ' + record.dataset.search).toLowerCase().includes(query));
    const sort = values.get('sort');
    if (sort) results.sort((a, b) => a.dataset.title.localeCompare(b.dataset.title) * (sort === 'za' ? -1 : 1));
    if (expedition) for (const record of results) camera.append(record);
    select(results.find(record => record.dataset.id === requested) ?? results[0]);
  }

  function restore() {
    const params = new URLSearchParams(location.search);
    for (const name of ['q', 'region', 'sort']) form.elements.namedItem(name).value = params.get(name) ?? '';
    filter(params.get('place'));
  }
  function step(direction) {
    const next = results[results.indexOf(active) + direction];
    if (next) select(next, { navigate: true, animate: true, historyEntry: true });
  }
  for (const button of steps) button.addEventListener('click', () => step(Number(button.dataset.step)));
  for (const choice of choices) choice.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    select(results.find(record => record.dataset.id === choice.dataset.choice), { navigate: true, animate: true, historyEntry: true });
  });
  form.addEventListener('submit', event => { event.preventDefault(); filter(); writeUrl(true); });
  form.addEventListener('input', event => { if (event.target.name === 'q') { filter(); writeUrl(false); } });
  form.addEventListener('change', event => { if (event.target.name !== 'q') { filter(); writeUrl(true); } });
  experience.querySelector('.transport').addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  addEventListener('popstate', restore);
  reduced.addEventListener('change', cancelMotion);
  addEventListener('pageswap', event => {
    const id = event.activation?.entry?.url?.split('/field/')[1];
    if (!id) return;
    const photo = records.find(record => record.dataset.id === id)?.querySelector('img');
    if (photo) {
      photo.style.viewTransitionName = 'field-photo';
      event.viewTransition?.finished.catch(() => {}).finally(() => { photo.style.viewTransitionName = ''; });
    }
  });
  experience.addEventListener('click', event => {
    if (event.target.closest('.open')) {
      try { sessionStorage.setItem('dzonga-lab-return', location.href); } catch { /* Optional return context. */ }
    }
  });
  if (expedition && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => {
      const crossing = entries.find(entry => entry.isIntersecting && !entry.target.hidden);
      if (crossing && crossing.target !== active) select(crossing.target);
    }, { rootMargin: '-28% 0px -48% 0px' });
    records.forEach(record => observer.observe(record));
  }
  addEventListener('pagehide', () => { cancelMotion(); observer?.disconnect(); });
  addEventListener('pageshow', event => {
    if (event.persisted) records.forEach(record => {
      record.querySelector('img').style.viewTransitionName = '';
      observer?.observe(record);
    });
  });
  restore();
  experience.classList.add('ready');
}
