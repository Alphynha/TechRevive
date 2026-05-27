# TechRevive — Não Descarte. Evolua.

> Projeto de Programação para Internet 1 — Instituto Federal de Pernambuco (IFPE) - Turma 2026.1

---

## Sobre o Projeto

O **TechRevive** é um site educacional sobre sustentabilidade digital, desenvolvido como Projeto para a disciplina de Programação para Internet 1 no IFPE. A proposta central é combater o descarte prematuro de notebooks através da educação: ensinando usuários a realizarem upgrades simples e manutenção básica, prolongando a vida útil de seus equipamentos.

**Lema:** *Não descarte. Evolua.*

---

## Objetivo

Democratizar o acesso ao conhecimento técnico sobre manutenção e upgrades de notebooks, promovendo uma cultura de reutilização e consumo consciente de eletrônicos.

---

## Funcionalidades

| Página | Descrição |
|---|---|
| **Home** | Apresentação do projeto, benefícios ambientais e convite à ação |
| **Componentes** | Guia sobre SSD, RAM, CPU e sistema de resfriamento com especificações |
| **Tutoriais** | Passo a passo de limpeza interna, troca de HD por SSD e upgrade de RAM |
| **Comprar/Vender** | Dicas de segurança, alertas de golpe, comparativo de preços e plataformas recomendadas |
| **Sobre** | Missão, visão, dados sobre impacto do lixo eletrônico e formulário de suporte técnico |

---

## Tecnologias

- **HTML5** — semântico e acessível (`aria-label`, `aria-current`, `role`)
- **CSS3** — variáveis CSS, Flexbox, Grid, media queries para responsividade
- **JavaScript (vanilla)** — exclusivamente para o feedback do formulário de suporte

Nenhuma dependência externa, framework ou ferramenta de build. O projeto abre diretamente no navegador.

---

## Estrutura de Arquivos

```
TechRevive/
├── index.html            # Página inicial
├── componentes.html      # Guia de componentes
├── tutoriais.html        # Tutoriais práticos
├── comprar-vender.html   # Compra e venda segura
├── sobre.html            # Sobre o projeto + formulário
├── css/
│   ├── global.css        # Reset, variáveis, header, footer, responsivo
│   ├── home.css          # Estilos da página inicial
│   ├── componentes.css   # Estilos da página de componentes
│   ├── tutoriais.css     # Estilos da página de tutoriais
│   ├── comprar-vender.css# Estilos da página de compra/venda
│   └── sobre.css         # Estilos da página sobre
└── img/
    ├── notebook-internals.png
    ├── ssd.jpg
    ├── ram.jpg
    ├── cpu.jpg
    ├── cooling.jpg
    ├── tut-limpeza.jpg
    ├── tut-ssd.jpg
    └── tut-ram.jpg
```

---

## Como Executar

Não há instalação ou build necessário. Basta abrir o arquivo `index.html` no navegador:

```bash
# Opção 1 — abrir diretamente
Duplo clique em index.html

# Opção 2 — servidor local com Node.js (npx)
npx serve .
```

---

## Design System

| Token | Valor | Uso |
|---|---|---|
| `--accent` | `#00C78C` | Verde principal (CTA, destaques) |
| `--dark-alt` | `#0d1117` | Fundo do header e footer |
| `--light-bg` | `#f4f5f7` | Fundo das páginas |
| `--font` | Inter | Tipografia global |

---

## Contexto Acadêmico

- **Instituição:** Instituto Federal de Pernambuco — IFPE
- **Tipo:** Projeto para a disciplina de Programação para Internet 1
- **Turma:** 2026.1
- **Tema:** Sustentabilidade digital e economia circular aplicadas a eletrônicos
- **Integrantes:**
    - Alfredo Guimarães
    - Matheus Amorim   
    - Gabriel Barbosa

---

## Licença

Projeto acadêmico sem fins lucrativos. Uso educacional livre.
