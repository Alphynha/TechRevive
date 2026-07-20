(function () {
  function iniciar() {
    const form = document.getElementById('support-form');
    if (!form) return;

    const btn = document.getElementById('btn-submit');
    const btnOriginal = btn.innerHTML;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const dados = {
        nome: form.nome.value.trim(),
        email: form.email.value.trim(),
        dispositivo: form.dispositivo.value.trim(),
        descricao: form.descricao.value.trim(),
      };

      btn.disabled = true;
      btn.textContent = 'Enviando...';

      try {
        await api.post('/contato', dados);
        btn.textContent = '✓ Solicitação enviada!';
        btn.style.background = '#00a876';
        form.reset();
      } catch (err) {
        btn.textContent = 'Erro ao enviar. Tente novamente.';
        btn.style.background = '#c0392b';
      }

      setTimeout(() => {
        btn.innerHTML = btnOriginal;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
