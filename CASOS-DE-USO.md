# Casos de Uso — Gestão de Conteúdo

As rotas de **gestão** do TechRevive (`POST` e `DELETE`) não têm tela no site — elas existem para demonstrar a inclusão e a remoção de itens direto na API. Este documento traz os casos prontos para rodar (por exemplo, durante a apresentação): cada um tem o comando `curl`, a resposta da API e o que muda na página ao recarregar.

## Antes de começar

1. Suba o servidor: `node server.js` (dentro de `backend/`).
2. Deixe a página aberta no navegador em `http://localhost:3000`.
3. Ao "ver mudar", **recarregue com `Ctrl+Shift+R`** (evita o cache do navegador).

> O `id` de um item novo vem na resposta do `POST` — use esse mesmo `id` no `DELETE`.

---

## 1. Incluir um componente

```bash
curl -X POST http://localhost:3000/api/componentes \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Bateria",
    "descricao": "Substituir a bateria estufada por uma nova prolonga a autonomia do notebook.",
    "imagem_url": "img/notebook-internals.png"
  }'
```

**Resposta:** `{ "id": 10, "mensagem": "Componente cadastrado com sucesso!" }`

**Ver mudar:** abra **`/componentes.html`** e recarregue → um card novo **"Bateria"** aparece no catálogo.

---

## 2. Excluir um componente

Use o `id` devolvido no passo anterior (ex.: `10`):

```bash
curl -X DELETE http://localhost:3000/api/componentes/10
```

**Resposta:** `{ "mensagem": "Componente removido com sucesso!" }`

**Ver mudar:** recarregue **`/componentes.html`** → o card **"Bateria"** some.

---

## 3. Incluir um produto (anúncio)

```bash
curl -X POST http://localhost:3000/api/produtos \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Teclado mecânico seminovo",
    "descricao": "Teclado mecânico ABNT2, switches marrons, pouco uso.",
    "preco": 180,
    "imagem_url": "img/notebook-internals.png",
    "tags_categoria": ["Teclado"],
    "usuario_id": 1
  }'
```

**Resposta:** `{ "id": 10, "mensagem": "Produto cadastrado com sucesso!" }`

**Ver mudar:** abra **`/comprar-vender.html`** e recarregue → o anúncio novo aparece na grade e surge o filtro de categoria **"Teclado"**.

---

## 4. Excluir um produto

```bash
curl -X DELETE http://localhost:3000/api/produtos/10
```

**Resposta:** `{ "mensagem": "Produto removido com sucesso!" }`

**Ver mudar:** recarregue **`/comprar-vender.html`** → o anúncio some (e o filtro "Teclado" também, já que não sobra nenhum produto nessa categoria).

---

## 5. Incluir um tutorial

Os tutoriais são baseados em vídeo do YouTube. O campo importante é o **`video_url`** — a URL de *embed* (formato `.../embed/ID`). A **miniatura do card é gerada automaticamente a partir do vídeo**, então não precisa mandar `imagem_url` (ele é só um fallback caso a miniatura do YouTube não carregue).

```bash
curl -X POST http://localhost:3000/api/tutoriais \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Trocar a bateria do notebook",
    "nivel": "Fácil",
    "tempo": "15 min",
    "resumo": "Passo a passo para trocar a bateria com segurança.",
    "video_url": "https://www.youtube.com/embed/Lh8X8vj39CE",
    "descricao": "Como remover a bateria antiga e instalar a nova.",
    "passos": [
      "Desligue e desconecte o carregador",
      "Abra a tampa inferior",
      "Solte o conector da bateria",
      "Instale a nova e feche"
    ],
    "ferramentas": ["Chave Phillips", "Espátula plástica"]
  }'
```

**Resposta:** `{ "id": 11, "mensagem": "Tutorial cadastrado com sucesso!" }` (o `id` vem na resposta — use-o no passo seguinte)

**Ver mudar:** abra **`/tutoriais.html`** e recarregue → o card do tutorial novo aparece já com a **miniatura do vídeo**. Clicando nele (ou indo em `/tutorial.html?id=<id>`) você vê o vídeo, o passo a passo e as ferramentas.

---

## 6. Excluir um tutorial

```bash
curl -X DELETE http://localhost:3000/api/tutoriais/11
```

**Resposta:** `{ "mensagem": "Tutorial removido com sucesso!" }`

**Ver mudar:** recarregue **`/tutoriais.html`** → o card some da lista.

---

## Casos de erro (validação da API)

**Campo obrigatório faltando → `400`:**

```bash
curl -X POST http://localhost:3000/api/componentes \
  -H "Content-Type: application/json" \
  -d '{ "descricao": "sem nome" }'
# { "error": "O nome do componente é obrigatório." }
```

**Remover um item que não existe → `404`:**

```bash
curl -X DELETE http://localhost:3000/api/produtos/9999
# { "error": "Produto não encontrado." }
```

---

## Voltar ao estado inicial

As alterações ficam salvas no banco (`techrevive.db`). Para desfazer tudo e recarregar os dados originais (8 componentes, 10 tutoriais, 9 produtos):

```bash
npm run seed
```
