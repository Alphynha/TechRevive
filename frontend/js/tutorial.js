(function () {
  const box = document.getElementById('tut-detalhe');
  if (!box) return;

  const BADGE = {
    'Fácil': 'badge-easy',
    'Intermediário': 'badge-inter',
    'Avançado': 'badge-adv',
  };

  const AVISO = `
    <aside class="warn-box" role="note">
      <p class="warn-title"><span aria-hidden="true">⚠</span> Atenção: Segurança em Primeiro Lugar</p>
      <p>Sempre desligue completamente o notebook e remova a bateria antes de qualquer intervenção.
        Trabalhe sobre superfície antiestática. Se não se sentir confortável, procure um profissional.</p>
    </aside>`;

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

  function temVideoReal(t) {
    return !!t.video_url && !/VIDEO_ID_/.test(t.video_url);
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

  function previewURL(embed) {
    const sep = embed.includes('?') ? '&' : '?';
    return embed + sep + 'autoplay=1&mute=1&controls=0&rel=0&modestbranding=1&playsinline=1';
  }

  function videoHTML(t) {
    if (!temVideoReal(t)) {
      return `<div class="tut-video tut-video-vazio"><span>Vídeo em breve</span></div>`;
    }
    const sep = t.video_url.includes('?') ? '&' : '?';
    const src = t.video_url + sep + 'rel=0&modestbranding=1';
    return `
      <div class="tut-video">
        <iframe src="${esc(src)}" title="${esc(t.titulo)}"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen></iframe>
      </div>`;
  }

  function passosHTML(passos) {
    if (!Array.isArray(passos) || !passos.length) return '';
    const lis = passos
      .map((p, i) => `<li class="tut-step"><span class="step-num" aria-hidden="true">${i + 1}</span>${esc(p)}</li>`)
      .join('');
    return `
      <section class="tut-bloco">
        <h2>Passo a passo</h2>
        <ol class="tut-steps">${lis}</ol>
      </section>`;
  }

  function ferramentasHTML(ferramentas) {
    if (!Array.isArray(ferramentas) || !ferramentas.length) return '';
    const lis = ferramentas.map((f) => `<li>${esc(f)}</li>`).join('');
    return `
      <section class="tut-bloco">
        <h2>Ferramentas necessárias</h2>
        <ul class="tut-ferramentas">${lis}</ul>
      </section>`;
  }

  function mainHTML(t) {
    const badge = BADGE[t.nivel] || 'badge-inter';
    return `
      <div class="tut-main">
        ${videoHTML(t)}
        <header class="tut-head">
          <h1>${esc(t.titulo)}</h1>
          <div class="tut-meta">
            <span class="${badge}">${esc(t.nivel)}</span>
            <span class="tut-time">⏱ ${esc(t.tempo)}</span>
          </div>
        </header>
        ${t.descricao ? `<p class="tut-desc">${esc(t.descricao)}</p>` : ''}
        ${AVISO}
        ${passosHTML(t.passos)}
        ${ferramentasHTML(t.ferramentas)}
      </div>`;
  }

  function sideItemHTML(t) {
    const src = thumbURL(t);
    const thumb = src
      ? `<img src="${esc(src)}" alt="${esc(t.titulo)}" loading="lazy"${
          t.imagem_url && t.imagem_url !== src
            ? ` onerror="this.onerror=null;this.src='${esc(t.imagem_url)}'"`
            : ''
        } />`
      : `<div class="tut-side-ph">Sem imagem</div>`;
    const dataVideo = temVideoReal(t) ? ` data-video="${esc(t.video_url)}"` : '';
    return `
      <a class="tut-side-item" href="tutorial.html?id=${encodeURIComponent(t.id)}"${dataVideo}>
        <div class="tut-side-thumb">${thumb}</div>
        <div class="tut-side-info">
          <span class="tut-side-title">${esc(t.titulo)}</span>
          <span class="tut-side-meta">${esc(t.nivel)} · ${esc(t.tempo)}</span>
        </div>
      </a>`;
  }

  function asideHTML(outros) {
    if (!outros.length) return '';
    return `
      <aside class="tut-aside" aria-label="Outros tutoriais">
        <h2 class="tut-aside-title">Outros tutoriais</h2>
        <div class="tut-side-lista">${outros.map(sideItemHTML).join('')}</div>
      </aside>`;
  }

  function ligarHoverLateral() {
    box.querySelectorAll('.tut-side-item[data-video]').forEach((item) => {
      const alvo = item.querySelector('.tut-side-thumb');
      if (!alvo) return;
      let iframe = null;

      item.addEventListener('mouseenter', () => {
        if (iframe) return;
        iframe = document.createElement('iframe');
        iframe.className = 'tut-side-video';
        iframe.src = previewURL(item.dataset.video);
        iframe.allow = 'autoplay; encrypted-media';
        iframe.setAttribute('tabindex', '-1');
        iframe.setAttribute('aria-hidden', 'true');
        alvo.appendChild(iframe);
      });

      item.addEventListener('mouseleave', () => {
        if (iframe) {
          iframe.remove();
          iframe = null;
        }
      });
    });
  }

  function render(t, lista) {
    document.title = `${t.titulo} — TechRevive`;
    const outros = (Array.isArray(lista) ? lista : []).filter(
      (x) => String(x.id) !== String(t.id)
    );
    box.innerHTML = `
      <a class="tut-voltar-link" href="tutoriais.html">← Voltar aos tutoriais</a>
      <div class="tut-layout">
        ${mainHTML(t)}
        ${asideHTML(outros)}
      </div>`;
    ligarHoverLateral();
  }

  function mensagem(texto) {
    box.innerHTML = `
      <p class="tut-msg">${esc(texto)}</p>
      <p><a class="tut-voltar" href="tutoriais.html">← Voltar aos tutoriais</a></p>`;
  }

  async function init() {
    const id = getId();
    if (!id) {
      mensagem('Tutorial não informado.');
      return;
    }

    box.innerHTML = '<p class="tut-msg">Carregando…</p>';
    try {
      const [t, lista] = await Promise.all([
        api.get('/tutoriais/' + encodeURIComponent(id)),
        api.get('/tutoriais').catch(() => []),
      ]);
      render(t, lista);
    } catch (e) {
      if (e && e.status === 404) {
        mensagem('Tutorial não encontrado.');
      } else {
        mensagem('Não foi possível carregar o tutorial. Rode o site por um servidor local.');
        console.error('[tutorial]', e);
      }
    }
  }

  init();
})();
