import {ui,isEnglish} from '../lib/locale-client';
import {
  readFilters,
  writeFilters,
  runSearch,
  readSearchIndex,
  type SearchEntry,
} from '../lib/search';
const root = document.querySelector<HTMLElement>('[data-archive]');
if (root) {
  const form = root.querySelector<HTMLFormElement>('form')!;
  const grid = root.querySelector<HTMLElement>('.archive-grid')!;
  const cards = [...grid.querySelectorAll<HTMLElement>('[data-work-id]')];
  const count = root.querySelector<HTMLElement>('.result-count')!;
  const empty = root.querySelector<HTMLElement>('.empty-state')!;
  let entries: SearchEntry[] = [];
  let ready = false;
  let timer: ReturnType<typeof setTimeout>;
  let state = readFilters(new URLSearchParams(location.search));
  if (!new URLSearchParams(location.search).has('view')) {
    try {
      const preference = localStorage.getItem('achmage-view');
      if (
        preference === 'list' ||
        (!preference && matchMedia('(max-width: 650px)').matches)
      ) {
        state.view = 'list';
        history.replaceState(
          null,
          '',
          location.pathname + '?' + writeFilters(state),
        );
      }
    } catch {}
  }
  function sync() {
    for (const key of [
      'resource',
      'q',
      'kind',
      'year',
      'topic',
      'course',
      'sort',
    ] as const) {
      const el = form.elements.namedItem(key) as
        HTMLInputElement | HTMLSelectElement;
      if (el) el.value = state[key] || '';
    }
    grid.dataset.view = state.view;
    root!
      .querySelectorAll<HTMLButtonElement>('[data-view-button]')
      .forEach((b) =>
        b.setAttribute(
          'aria-pressed',
          String(b.dataset.viewButton === state.view),
        ),
      );
  }
  function read() {
    const f = new FormData(form);
    for (const key of ['q', 'kind', 'year', 'topic', 'course', 'sort', 'resource'] as const)
      state[key] = String(f.get(key) || '');
  }
  function render(push = false) {
    sync();
    if (!ready) return;
    const result = runSearch(entries, state);
    const found = new Map(result.map((r) => [r.entry.workId, r]));
    cards.forEach((card) => {
      const hit = found.get(card.dataset.workId!);
      card.hidden = !hit;
      const line = card.querySelector<HTMLElement>('.search-match')!;
      line.replaceChildren();
      line.hidden = !state.q || !hit;
      if (state.q && hit) {
        const text = document.createElement('span');
        text.textContent = (hit.excerpt || hit.entry.summary || '').slice(
          0,
          210,
        );
        line.append(text);
        if (hit.segmentTitle) {
          const link = document.createElement('a');
          link.href = hit.href;
          link.textContent =
            ' — ' +
            hit.segmentTitle +
            (hit.entry.segmentKind === 'caption' ? ui(' 구간 보기') : hit.entry.segmentKind === 'poster' ? ui(' 포스터 보기') : ui(' 읽기'));
          line.append(link);
        }
      }
    });
    grid.querySelectorAll('.month-heading').forEach(el=>el.remove());
    const byMonth=['latest','oldest'].includes(state.sort || (state.q?'relevance':'latest'));
    let previousMonth='';
    result.forEach((hit) => {
      const month=(hit.entry.date||'').slice(0,7);
      if(byMonth && month!==previousMonth){
        const h=document.createElement('h2');h.className='month-heading';
        h.textContent=(isEnglish()?month+' · ':month.replace('-', '년 ')+'월 · ')+result.filter(x=>(x.entry.date||'').startsWith(month)).length;
        grid.append(h);previousMonth=month;
      }
      const card = cards.find((c) => c.dataset.workId === hit.entry.workId);
      if (card) grid.append(card);
    });
    empty.hidden = result.length > 0;
    count.textContent =
      (state.q ? '“' + state.q + '” · ' : '') +
      result.length +
      (isEnglish()?' resources / ':'개 자료 / 전체 ') +
      cards.length +
      (isEnglish()?' total':'개');
    if (push) {
      const query = writeFilters(state);
      const next = location.pathname + (query ? '?' + query : '');
      if (next !== location.pathname + location.search)
        history.pushState(null, '', next);
    }
  }
  if (state.year || state.topic || state.course || state.sort)
    root.querySelector<HTMLDetailsElement>('.advanced-filters')!.open = true;
  sync();
  fetch(isEnglish()?'/en/search-index.json':'/search-index.json')
    .then((r) => {
      if (!r.ok) throw Error('index');
      return r.json();
    })
    .then((data) => {
      entries = readSearchIndex(data);
      ready = true;
      render();
    })
    .catch(() => {
      count.textContent =
        ui('검색 데이터를 불러오지 못했습니다. 전체 자료를 둘러보거나 새로고침해 주세요.');
      form
        .querySelectorAll<HTMLInputElement>('input,select,button')
        .forEach((e) => (e.disabled = true));
    });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearTimeout(timer);
    read();
    render(true);
  });
  form.addEventListener('input', (e) => {
    if ((e.target as HTMLInputElement).name !== 'q') return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      read();
      render(true);
    }, 250);
  });
  form.addEventListener('change', () => {
    read();
    render(true);
  });
  const reset = () => {
    clearTimeout(timer);
    state = {
      q: '',
      resource: '',
      kind: '',
      year: '',
      topic: '',
      course: '',
      sort: '',
      view: state.view,
    };
    sync();
    render(true);
  };
  form.addEventListener('reset', (e) => {
    e.preventDefault();
    reset();
  });
  root.querySelector('[data-reset]')?.addEventListener('click', reset);
  root.querySelectorAll<HTMLButtonElement>('[data-view-button]').forEach((b) =>
    b.addEventListener('click', () => {
      state.view = b.dataset.viewButton!;
      try {
        localStorage.setItem('achmage-view', state.view);
      } catch {}
      render(true);
    }),
  );
  window.addEventListener('popstate', () => {
    clearTimeout(timer);
    state = readFilters(new URLSearchParams(location.search));
    render();
  });
}
