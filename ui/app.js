async function call(path, { method = 'GET', body, query = '' } = {}) {
  const text = await lerd.api(path + query, { method, body: body && JSON.stringify(body) });
  return typeof text === 'string' ? JSON.parse(text) : text;
}

// One card per site. All values are set with textContent: they come from repositories.
function siteCard(parent, name) {
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  const card = el('div', 'lerd-card');
  const head = el('div', 'lerd-toolbar');
  const title = el('strong', '', name);
  const pill = el('span', 'lerd-pill', '...');
  const info = el('div', 'lerd-muted lerd-mono');
  const check = el('button', '', 'Cek');
  const pull = el('button', 'primary', 'Pull');
  const form = el('form', 'lerd-toolbar');
  const url = el('input');
  url.placeholder = 'https://github.com/owner/repo';
  url.required = true;
  const link = el('button', '', 'Hubungkan');
  form.append(url, link);
  form.hidden = pull.hidden = true;
  const out = el('pre', 'lerd-mono');
  out.style.whiteSpace = 'pre-wrap';
  head.append(title, pill, check, pull);
  card.append(head, info, form, out);
  parent.append(card);
  const query = '?site=' + encodeURIComponent(name);

  async function refresh(fetch) {
    try {
      const s = await call('status', { query: query + (fetch ? '&fetch=1' : '') });
      let label = 'bukan git', cls = 'warn';
      if (s.git && !s.remote) label = 'tanpa remote';
      else if (s.git && s.error) { label = 'gagal cek'; cls = 'bad'; }
      else if (s.git && s.behind) label = s.behind + ' commit baru';
      else if (s.git && s.fetched) { label = 'terbaru'; cls = 'ok'; }
      else if (s.git) { label = 'belum dicek'; cls = ''; }
      pill.textContent = label;
      pill.className = 'lerd-pill ' + cls;
      info.textContent = s.git
        ? [s.branch, s.remote, s.changes + ' perubahan lokal', s.ahead ? s.ahead + ' belum di-push' : ''].filter(Boolean).join(' · ')
        : '';
      form.hidden = !!(s.git && s.remote);
      pull.hidden = !(s.git && s.remote);
      if (s.error) out.textContent = s.error;
    } catch (e) { out.textContent = e.message; }
  }

  async function run(button, work) {
    button.disabled = true;
    out.textContent = 'Memproses...';
    try { out.textContent = (await work()).message; await refresh(false); }
    catch (e) { out.textContent = e.message; }
    button.disabled = false;
  }

  check.addEventListener('click', async () => { out.textContent = ''; await refresh(true); });
  pull.addEventListener('click', () => run(pull, () => call('pull', { method: 'POST', query })));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    run(link, () => call('connect', { method: 'POST', query, body: { url: url.value } }));
  });
  refresh(false);
  return { refresh };
}
