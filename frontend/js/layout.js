(function () {
  const LINKS = [
    { href: 'index.html', label: 'Home' },
    { href: 'componentes.html', label: 'Componentes' },
    { href: 'tutoriais.html', label: 'Tutoriais' },
    { href: 'comprar-vender.html', label: 'Marketplace' },
    { href: 'sobre.html', label: 'Sobre' },
  ];

  const LOGO = `
    <a href="index.html" class="logo" aria-label="TechRevive — Página inicial">
      <div class="logo-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
        </svg>
      </div>
      TechRevive
    </a>`;

  function currentPage() {
    const file = location.pathname.split('/').pop();
    return file && file.length ? file : 'index.html';
  }

  function navHTML(active) {
    const items = LINKS.map(({ href, label }) => {
      const cur = href === active ? ' aria-current="page"' : '';
      return `<li><a href="${href}"${cur}>${label}</a></li>`;
    }).join('');
    return `<nav aria-label="Navegação principal"><ul class="nav">${items}</ul></nav>`;
  }

  function authHTML() {
    return `
      <a href="login.html" class="btn-auth ghost">Entrar</a>
      <a href="cadastro.html" class="btn-auth solid">Cadastrar</a>`;
  }

  function headerHTML(active) {
    return `
      <header class="header">
        ${LOGO}
        <div class="header-right">
          ${navHTML(active)}
          <div class="nav-auth" id="nav-auth">${authHTML()}</div>
        </div>
      </header>`;
  }

  function footerHTML() {
    const ano = new Date().getFullYear();
    return `
      <footer class="footer">
        <p><strong>TechRevive - Sustentabilidade Digital</strong></p>
        <p>Não descarte. Evolua. © <time datetime="${ano}">${ano}</time></p>
      </footer>`;
  }

  function mount() {
    const active = currentPage();
    document.body.insertAdjacentHTML('afterbegin', headerHTML(active));
    document.body.insertAdjacentHTML('beforeend', footerHTML());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
