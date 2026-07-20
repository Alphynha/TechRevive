async function carregarComponentes() {
  const grid = document.querySelector(".components-grid");
  if (!grid) return;

  try {
    const componentes = await api.get("/componentes");
    renderizarComponentes(grid, componentes);
  } catch (erro) {
    console.error("[componentes]", erro);
    grid.innerHTML = "";
    const aviso = document.createElement("p");
    aviso.className = "components-erro";
    aviso.textContent =
      "Não foi possível carregar os componentes. Rode o site por um servidor local (ex.: python3 -m http.server).";
    grid.appendChild(aviso);
  }
}

function renderizarComponentes(grid, componentes) {
  grid.innerHTML = "";
  const fragmento = document.createDocumentFragment();
  componentes.forEach((componente) => {
    fragmento.appendChild(criarCard(componente));
  });
  grid.appendChild(fragmento);
}

function criarCard(componente) {
  const card = document.createElement("article");
  card.className = "comp-card";
  if (componente.id != null) {
    card.id = `card-${componente.id}`;
  }

  const imgWrap = document.createElement("div");
  imgWrap.className = "comp-img-wrap";

  if (componente.imagem_url) {
    const img = document.createElement("img");
    img.src = componente.imagem_url;
    img.alt = componente.imagem_alt || componente.nome || "";
    img.loading = "lazy";
    img.addEventListener("error", () => {
      img.remove();
      imgWrap.appendChild(criarPlaceholderImagem());
    });
    imgWrap.appendChild(img);
  } else {
    imgWrap.appendChild(criarPlaceholderImagem());
  }

  const body = document.createElement("div");
  body.className = "comp-body";

  const titulo = document.createElement("h2");
  titulo.textContent = componente.nome || "";

  const descricao = document.createElement("p");
  descricao.textContent = componente.descricao || "";

  body.appendChild(titulo);
  body.appendChild(descricao);

  card.appendChild(imgWrap);
  card.appendChild(body);
  return card;
}

function criarPlaceholderImagem() {
  const ph = document.createElement("div");
  ph.className = "comp-img-placeholder";
  ph.textContent = "Sem imagem";
  return ph;
}

document.addEventListener("DOMContentLoaded", carregarComponentes);
