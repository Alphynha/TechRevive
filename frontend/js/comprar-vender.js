(function () {
  const grid = document.getElementById('mkt-lista');
  const input = document.getElementById('mkt-busca');
  const status = document.getElementById('mkt-status');
  const filtros = document.getElementById('mkt-filtros');
  if (!grid) return;

  const ACENTOS = new RegExp('[\\u0300-\\u036f]', 'g');

  let todos = [];
  let categoriaAtiva = '';

  function esc(valor) {
    return String(valor == null ? '' : valor)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normalizar(texto) {
    return String(texto == null ? '' : texto)
      .toLowerCase()
      .normalize('NFD')
      .replace(ACENTOS, '');
  }

  function formatPreco(v) {
    if (v == null || isNaN(Number(v))) return 'A combinar';
    return Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  function categorias() {
    const set = new Set();
    todos.forEach((p) => (p.tags_categoria || []).forEach((t) => set.add(t)));
    return [...set].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  }

  function imagemHTML(p) {
    if (!p.imagem_url) return `<div class="mkt-card-ph">Sem foto</div>`;
    return `<img src="${esc(p.imagem_url)}" alt="${esc(p.titulo)}" loading="lazy" />`;
  }

  function tagsHTML(p) {
    return (p.tags_categoria || [])
      .map((t) => `<span class="mkt-tag">${esc(t)}</span>`)
      .join('');
  }

  function cardHTML(p) {
    return `
      <a class="mkt-card" href="produto.html?id=${encodeURIComponent(p.id)}">
        <div class="mkt-card-img">
          ${imagemHTML(p)}
        </div>
        <div class="mkt-card-body">
          <h2 class="mkt-titulo">${esc(p.titulo)}</h2>
          <span class="mkt-preco">${esc(formatPreco(p.preco))}</span>
          <div class="mkt-tags">${tagsHTML(p)}</div>
        </div>
      </a>`;
  }

  function render(lista) {
    grid.innerHTML = lista.map(cardHTML).join('');
  }

  function renderFiltros() {
    const botoes = ['<button type="button" class="mkt-filtro is-active" data-cat="">Todos</button>'];
    categorias().forEach((c) => {
      botoes.push(`<button type="button" class="mkt-filtro" data-cat="${esc(c)}">${esc(c)}</button>`);
    });
    filtros.innerHTML = botoes.join('');
  }

  function marcarFiltroAtivo() {
    filtros.querySelectorAll('.mkt-filtro').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.cat === categoriaAtiva);
    });
  }

  function filtrar() {
    const termo = normalizar(input ? input.value : '').trim();
    return todos.filter((p) => {
      if (categoriaAtiva && !(p.tags_categoria || []).includes(categoriaAtiva)) return false;
      if (!termo) return true;
      const alvo = normalizar(
        `${p.titulo} ${p.descricao} ${(p.tags_categoria || []).join(' ')}`
      );
      return alvo.includes(termo);
    });
  }

  function setStatus(msg) {
    if (status) status.textContent = msg || '';
  }

  function aplicar() {
    const resultado = filtrar();
    render(resultado);
    setStatus(resultado.length ? '' : 'Nenhum anúncio encontrado para essa busca.');
  }

  async function init() {
    setStatus('Carregando anúncios…');
    try {
      todos = await api.get('/produtos');
      setStatus('');
      renderFiltros();
      render(todos);
    } catch (e) {
      setStatus('Não foi possível carregar os anúncios. Rode o site por um servidor local (ex.: python3 -m http.server).');
      console.error('[marketplace]', e);
    }
  }

  if (input) {
    input.addEventListener('input', aplicar);
  }

  if (filtros) {
    filtros.addEventListener('click', (ev) => {
      const btn = ev.target.closest('.mkt-filtro');
      if (!btn) return;
      categoriaAtiva = btn.dataset.cat || '';
      marcarFiltroAtivo();
      aplicar();
    });
  }

  init();
})();
