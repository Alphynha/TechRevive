(function () {
  const box = document.getElementById('prod-detalhe');
  if (!box) return;

  function esc(valor) {
    return String(valor == null ? '' : valor)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getId() {
    return new URLSearchParams(location.search).get('id');
  }

  function formatPreco(v) {
    if (v == null || isNaN(Number(v))) return 'A combinar';
    return Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  function tagsHTML(p) {
    return (p.tags_categoria || [])
      .map((t) => `<span class="prod-tag">${esc(t)}</span>`)
      .join('');
  }

  function imagemHTML(p) {
    if (!p.imagem_url) return `<div class="prod-img-ph">Sem foto</div>`;
    return `<img class="prod-img" src="${esc(p.imagem_url)}" alt="${esc(p.titulo)}" />`;
  }

  function vendedorHTML(p) {
    const nome = p.usuario_id != null ? `Vendedor #${esc(p.usuario_id)}` : 'Vendedor';
    return `<p class="prod-vendedor">${nome}</p>`;
  }

  function outroCardHTML(p) {
    const img = p.imagem_url
      ? `<img src="${esc(p.imagem_url)}" alt="${esc(p.titulo)}" loading="lazy" />`
      : `<div class="prod-card-ph">Sem foto</div>`;
    return `
      <a class="prod-card" href="produto.html?id=${encodeURIComponent(p.id)}">
        <div class="prod-card-img">${img}</div>
        <div class="prod-card-body">
          <span class="prod-card-preco">${esc(formatPreco(p.preco))}</span>
          <span class="prod-card-titulo">${esc(p.titulo)}</span>
        </div>
      </a>`;
  }

  function outrosHTML(outros) {
    if (!outros.length) return '';
    return `
      <section class="prod-outros" aria-label="Outros anúncios">
        <h2 class="prod-outros-title">Outros anúncios</h2>
        <div class="prod-outros-grid">${outros.map(outroCardHTML).join('')}</div>
      </section>`;
  }

  function render(p, lista) {
    document.title = `${p.titulo} — TechRevive`;
    const outros = (Array.isArray(lista) ? lista : []).filter(
      (x) => String(x.id) !== String(p.id)
    );
    box.innerHTML = `
      <a class="prod-voltar-link" href="comprar-vender.html">← Voltar ao marketplace</a>

      <div class="prod-top">
        <div class="prod-galeria">${imagemHTML(p)}</div>

        <aside class="prod-info">
          <span class="prod-preco">${esc(formatPreco(p.preco))}</span>
          <h1 class="prod-titulo">${esc(p.titulo)}</h1>
          <div class="prod-badges">
            ${tagsHTML(p)}
          </div>
          <button type="button" class="prod-comprar" id="prod-comprar">Comprar</button>
          ${vendedorHTML(p)}
        </aside>
      </div>

      <section class="prod-desc-bloco">
        <h2>Descrição</h2>
        <p class="prod-desc">${esc(p.descricao) || 'Sem descrição.'}</p>
      </section>

      ${outrosHTML(outros)}`;

    const btnComprar = document.getElementById('prod-comprar');
    if (btnComprar) {
      btnComprar.addEventListener('click', () => {
        window.open('pagamento.html?id=' + encodeURIComponent(p.id), '_blank');
      });
    }
  }

  function mensagem(texto) {
    box.innerHTML = `
      <p class="prod-msg">${esc(texto)}</p>
      <p><a class="prod-voltar" href="comprar-vender.html">← Voltar ao marketplace</a></p>`;
  }

  async function init() {
    const id = getId();
    if (!id) {
      mensagem('Anúncio não informado.');
      return;
    }

    box.innerHTML = '<p class="prod-msg">Carregando…</p>';
    try {
      const [p, lista] = await Promise.all([
        api.get('/produtos/' + encodeURIComponent(id)),
        api.get('/produtos').catch(() => []),
      ]);
      render(p, lista);
    } catch (e) {
      if (e && e.status === 404) {
        mensagem('Anúncio não encontrado.');
      } else {
        mensagem('Não foi possível carregar o anúncio. Rode o site por um servidor local.');
        console.error('[produto]', e);
      }
    }
  }

  init();
})();
