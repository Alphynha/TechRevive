# TechRevive — Não Descarte. Evolua.

> Projeto de Programação para Internet 1 — Instituto Federal de Pernambuco (IFPE) — Turma 2026.1

---

## Sobre o Projeto

O **TechRevive** é um site educacional sobre sustentabilidade digital, desenvolvido para a disciplina de Programação para Internet 1 no IFPE. A proposta é combater o descarte prematuro de notebooks através da educação: ensinar upgrades simples e manutenção básica para prolongar a vida útil dos equipamentos.

O projeto começou como um site estático e evoluiu para uma aplicação **full-stack**: um front-end em HTML/CSS/JavaScript puro que consome uma API REST própria (Node.js + Express + SQLite).

**Lema:** *Não descarte. Evolua.*

---

## Tecnologias

**Front-end** (pasta `frontend/`)
- HTML5 semântico e acessível (`aria-label`, `aria-current`, `role`)
- CSS3 — variáveis, Flexbox, Grid e media queries
- JavaScript (vanilla) — sem framework nem build. Toda comunicação com o back-end passa por `js/api.js`

**Back-end** (pasta `backend/`)
- Node.js + Express 5
- SQLite (via `sqlite3`) — banco em arquivo, criado automaticamente
- O mesmo servidor Express também entrega as páginas do front (mesma porta)

---

## Estrutura de Arquivos

```
TechRevive/
├── backend/
│   ├── server.js            # Express: serve o front e as rotas /api (porta 3000)
│   ├── database.js          # conexão SQLite + criação das tabelas
│   ├── seed.js              # popula o banco a partir de dados/
│   ├── dados/               # dados iniciais em JSON
│   │   ├── componentes.json
│   │   ├── tutoriais.json
│   │   └── produtos.json
│   ├── routes/
│   │   ├── componentes.js
│   │   ├── tutoriais.js
│   │   ├── produtos.js
│   │   └── contato.js       # formulário de suporte
│   └── package.json
│
└── frontend/
    ├── index.html           # Home
    ├── componentes.html     # Guia de componentes
    ├── tutoriais.html       # Lista de tutoriais
    ├── tutorial.html        # Tutorial individual (?id=N)
    ├── comprar-vender.html  # Marketplace (lista de anúncios)
    ├── produto.html         # Anúncio individual (?id=N)
    ├── pagamento.html       # Checkout simulado (?id=N)
    ├── sobre.html           # Sobre + formulário de suporte
    ├── css/                 # um arquivo por página + global.css
    ├── js/                  # api.js, layout.js e um script por página
    └── img/
```

---

## Como Executar

O TechRevive roda inteiro no Node: o mesmo servidor entrega a API **e** as páginas. Na primeira execução, o banco é populado automaticamente com os dados iniciais.

```bash
cd backend
npm install          # instala as dependências (uma vez)
node server.js       # sobe tudo em http://localhost:3000
```

Depois é só abrir **http://localhost:3000/index.html** no navegador.

> `npm start` também roda o servidor. Para **resetar** os dados iniciais a qualquer momento (apaga tudo e recarrega de `dados/`), use `npm run seed`.

---

## Páginas

| Página | Descrição |
|---|---|
| **Home** (`index.html`) | Apresentação do projeto + seção "Explore" com a contagem real de itens vinda da API |
| **Componentes** (`componentes.html`) | Catálogo de peças (SSD, RAM, CPU, resfriamento…) carregado da API |
| **Tutoriais** (`tutoriais.html`) | Lista com busca instantânea e preview de vídeo no hover |
| **Tutorial** (`tutorial.html?id=N`) | Página individual: vídeo do YouTube, passo a passo e ferramentas |
| **Marketplace** (`comprar-vender.html`) | Grade de anúncios com busca e filtro por categoria, mais dicas de compra segura |
| **Produto** (`produto.html?id=N`) | Anúncio individual + botão "Comprar" |
| **Pagamento** (`pagamento.html?id=N`) | Checkout **simulado** (nada é enviado ao servidor) |
| **Sobre** (`sobre.html`) | Missão do projeto + formulário de suporte que grava no banco |

---

## API

**Base URL:** `http://localhost:3000/api` · Todos os dados trafegam em **JSON**.
Erros seguem o padrão `{ "error": "mensagem do erro" }`.

### Rotas usadas pelo site

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/componentes` | Lista todos os componentes |
| `GET` | `/tutoriais` | Lista tutoriais (aceita `?busca=termo`) |
| `GET` | `/tutoriais/:id` | Um tutorial específico |
| `GET` | `/produtos` | Lista todos os anúncios |
| `GET` | `/produtos/:id` | Um anúncio específico |
| `POST` | `/contato` | Envia o formulário de suporte (`nome`, `email`, `dispositivo`, `descricao`) |

### Rotas administrativas *(gestão, não ligadas às telas)*

Criadas para demonstrar casos de uso de inclusão/remoção (via `curl`, Postman etc.). Não têm interface no site.

| Método | Rota | Descrição |
|---|---|---|
| `POST` | `/componentes` | Cadastra um componente |
| `DELETE` | `/componentes/:id` | Remove um componente |
| `POST` | `/tutoriais` | Cadastra um tutorial |
| `DELETE` | `/tutoriais/:id` | Remove um tutorial |
| `POST` | `/produtos` | Cadastra um anúncio (`titulo`, `preco`, `usuario_id`… ) |
| `DELETE` | `/produtos/:id` | Remove um anúncio |

Exemplo de inclusão:

```bash
curl -X POST http://localhost:3000/api/componentes \
  -H "Content-Type: application/json" \
  -d '{ "nome": "Bateria", "descricao": "Substituição de bateria", "imagem_url": "img/bateria.jpg" }'
```

O passo a passo completo de incluir/excluir itens (com o que muda em cada página) está em **[CASOS-DE-USO.md](CASOS-DE-USO.md)**.

---

## Design System

| Token | Valor | Uso |
|---|---|---|
| `--accent` | `#00C78C` | Verde principal (CTA, destaques) |
| `--dark` | `#111827` | Texto e detalhes escuros |
| `--dark-alt` | `#0d1117` | Fundo do header e footer |
| `--light-bg` | `#f4f5f7` | Fundo das páginas |
| `--font` | Inter | Tipografia global |

---

## Contexto Acadêmico

- **Instituição:** Instituto Federal de Pernambuco — IFPE
- **Disciplina:** Programação para Internet 1
- **Turma:** 2026.1
- **Tema:** Sustentabilidade digital e economia circular aplicadas a eletrônicos
- **Integrantes:**
    - Alfredo Guimarães
    - Matheus Amorim
    - Gabriel Barbosa

---

## Licença

Projeto acadêmico sem fins lucrativos. Uso educacional livre.
