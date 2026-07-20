(function () {
  const NOMES = {
    componentes: ['componente', 'componentes'],
    tutoriais: ['tutorial', 'tutoriais'],
    produtos: ['anúncio', 'anúncios'],
  };

  async function preencherContador(span) {
    const recurso = span.dataset.recurso;
    const nomes = NOMES[recurso];
    if (!nomes) return;

    try {
      const lista = await api.get('/' + recurso);
      const total = Array.isArray(lista) ? lista.length : 0;
      span.textContent = total + ' ' + (total === 1 ? nomes[0] : nomes[1]);
    } catch (e) {
      span.remove();
    }
  }

  function iniciar() {
    document.querySelectorAll('.explore-count').forEach(preencherContador);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
