(function () {
  const form = document.getElementById('pag-form');
  const btn = document.getElementById('pag-btn');
  const resumo = document.getElementById('pag-resumo');
  const sucesso = document.getElementById('pag-sucesso');
  if (!form) return;

  function esc(valor) {
    return String(valor == null ? '' : valor)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatPreco(v) {
    if (v == null || isNaN(Number(v))) return 'A combinar';
    return Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  async function carregarResumo() {
    const id = new URLSearchParams(location.search).get('id');
    if (!id) {
      resumo.innerHTML = '<span class="pag-resumo-item">Item selecionado</span>';
      return;
    }
    try {
      const p = await api.get('/produtos/' + encodeURIComponent(id));
      resumo.innerHTML =
        `<span class="pag-resumo-item">${esc(p.titulo)}</span>` +
        `<span class="pag-resumo-preco">${esc(formatPreco(p.preco))}</span>`;
    } catch (e) {
      resumo.innerHTML = '<span class="pag-resumo-item">Item selecionado</span>';
    }
  }

  function todosPreenchidos() {
    return [...form.querySelectorAll('input[required]')].every(
      (campo) => campo.value.trim() !== ''
    );
  }

  function atualizarBotao() {
    btn.disabled = !todosPreenchidos();
  }

  form.addEventListener('input', atualizarBotao);

  function soDigitos(v) {
    return v.replace(/\D/g, '');
  }

  function mascaraNumero(v) {
    return soDigitos(v).slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 ');
  }

  function mascaraValidade(v) {
    const d = soDigitos(v).slice(0, 4);
    return d.length <= 2 ? d : d.slice(0, 2) + '/' + d.slice(2);
  }

  function aplicarMascara(id, mascara) {
    const campo = document.getElementById(id);
    if (!campo) return;
    campo.addEventListener('input', () => {
      campo.value = mascara(campo.value);
    });
  }

  aplicarMascara('pag-numero', mascaraNumero);
  aplicarMascara('pag-validade', mascaraValidade);
  aplicarMascara('pag-cvv', soDigitos);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!todosPreenchidos()) return;

    form.hidden = true;
    sucesso.hidden = false;

    setTimeout(() => window.close(), 3500);
  });

  carregarResumo();
  atualizarBotao();
})();
