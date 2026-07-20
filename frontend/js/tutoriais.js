(function () {
  const grid = document.getElementById('tut-lista');
  const input = document.getElementById('tut-busca');
  const status = document.getElementById('tut-status');
  if (!grid) return;

  const BADGE = {
    'Fácil': 'badge-easy',
    'Intermediário': 'badge-inter',
    'Avançado': 'badge-adv',
  };

  const ACENTOS = new RegExp('[\\u0300-\\u036f]', 'g');

  let todos = [];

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

  function temVideoReal(t) {
    return !!t.video_url && !/VIDEO_ID_/.test(t.video_url);
  }

  function previewURL(embed) {
    const sep = embed.includes('?') ? '&' : '?';
    return embed + sep + 'autoplay=1&mute=1&controls=0&rel=0&modestbranding=1&playsinline=1';
  }

  function videoId(embed) {
    const m = String(embed).match(/\/embed\/([^?/&]+)/);
    return m ? m[1] : null;
  }

  function thumbURL(t) {
    if (temVideoReal(t)) {
      const id = videoId(t.video_url);
      if (id) return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
    }
    return t.imagem_url || '';
  }

  function imagemHTML(t) {
    const src = thumbURL(t);
    if (!src) return `<div class="tut-card-ph">Sem imagem</div>`;
    const fallback =
      t.imagem_url && t.imagem_url !== src
        ? ` onerror="this.onerror=null;this.src='${esc(t.imagem_url)}'"`
        : '';
    return `<img src="${esc(src)}" alt="${esc(t.titulo)}" loading="lazy"${fallback} />`;
  }

  function cardHTML(t) {
    const badge = BADGE[t.nivel] || 'badge-inter';
    const dataVideo = temVideoReal(t) ? ` data-video="${esc(t.video_url)}"` : '';
    return `
      <a class="tut-card" href="tutorial.html?id=${encodeURIComponent(t.id)}"${dataVideo}>
        <div class="tut-card-img">${imagemHTML(t)}</div>
        <div class="tut-card-body">
          <h2>${esc(t.titulo)}</h2>
          <div class="tut-meta">
            <span class="${badge}">${esc(t.nivel)}</span>
            <span class="tut-time">⏱ ${esc(t.tempo)}</span>
          </div>
          <p class="tut-card-resumo">${esc(t.resumo)}</p>
          <span class="tut-card-cta">Ver tutorial →</span>
        </div>
      </a>`;
  }

  function ligarHover() {
    grid.querySelectorAll('.tut-card[data-video]').forEach((card) => {
      const alvo = card.querySelector('.tut-card-img');
      if (!alvo) return;
      let iframe = null;

      card.addEventListener('mouseenter', () => {
        if (iframe) return;
        iframe = document.createElement('iframe');
        iframe.className = 'tut-card-video';
        iframe.src = previewURL(card.dataset.video);
        iframe.allow = 'autoplay; encrypted-media';
        iframe.setAttribute('tabindex', '-1');
        iframe.setAttribute('aria-hidden', 'true');
        alvo.appendChild(iframe);
      });

      card.addEventListener('mouseleave', () => {
        if (iframe) {
          iframe.remove();
          iframe = null;
        }
      });
    });
  }

  function render(lista) {
    grid.innerHTML = lista.map(cardHTML).join('');
    ligarHover();
  }

  function filtrar(termo) {
    const t = normalizar(termo).trim();
    if (!t) return todos;
    return todos.filter((item) =>
      normalizar(`${item.titulo} ${item.resumo} ${item.nivel}`).includes(t)
    );
  }

  function setStatus(msg) {
    if (status) status.textContent = msg || '';
  }

  async function init() {
    setStatus('Carregando tutoriais…');
    try {
      todos = await api.get('/tutoriais');
      setStatus('');
      render(todos);
    } catch (e) {
      setStatus('Não foi possível carregar os tutoriais. Rode o site por um servidor local (ex.: python3 -m http.server).');
      console.error('[tutoriais]', e);
    }
  }

  if (input) {
    input.addEventListener('input', () => {
      const resultado = filtrar(input.value);
      render(resultado);
      setStatus(resultado.length ? '' : 'Nenhum tutorial encontrado para essa busca.');
    });
  }

  init();
})();
