# Documentação da API - TechRevive

Este documento define os endpoints da API para o projeto TechRevive. Todos os dados devem ser enviados e recebidos no formato **JSON**.

**Base URL:** `http://localhost:3000`

---

## 1. Autenticação

### Cadastro de Usuário
- **Método:** `POST`
- **Rota:** `/api/auth/cadastro`
- **Corpo da Requisição (Payload):**
  ```json
  {
    "nome": "Nome do usuário",
    "email": "usuario@email.com",
    "senha": "senhaSegura123"
  }
  ```
- **Resposta Sucesso (201 Created):**
  ```json
  {
    "mensagem": "Usuário criado com sucesso"
  }
  ```

### Login de Usuário
- **Método:** `POST`
- **Rota:** `/api/auth/login`
- **Corpo da Requisição (Payload):**
  ```json
  {
    "email": "usuario@email.com",
    "senha": "senhaSegura123"
  }
  ```
- **Resposta Sucesso (200 OK):**
  ```json
  {
    "mensagem": "Login bem sucedido!",
    "usuario": {
      "id": 1,
      "nome": "Nome do Usuário",
      "email": "usuario@email.com"
    }
  }
  ```

## 2. Componentes

### Listar todos os componentes
- **Método:** `GET`
- **Rota:** `/api/componentes`
- **Resposta Sucesso (200 OK):**
  ```json
  [
    { 
      "id": 1, 
      "nome": "SSD Kingston 480GB", 
      "descricao": "SSD interno de alta performance", 
      "tipo": "Armazenamento", 
      "quantidade": 10 
    },
    { 
      "id": 2, 
      "nome": "Memória RAM Corsair 8GB", 
      "descricao": "DDR4 3200MHz", 
      "tipo": "Memória", 
      "quantidade": 5 
    }
  ]
  ```

## 3. Tutoriais

### Listar tutoriais (com busca opcional)
- **Método:** `GET`
- **Rota:** `/api/tutoriais` ou `/api/tutoriais?busca=termo`
- **Resposta Sucesso (200 OK):**
  ```json
  [
    {
      "id": 1,
      "titulo": "Como trocar a tela do notebook",
      "conteudo": "Passo a passo detalhado para abrir a carcaça e substituir o display...",
      "autor_id": 1
    }
  ]
  ```

### Tutorial especifico
- **Método:** `GET`
- **Rota:** `/api/tutoriais/:id`
- **Resposta Sucesso (200 OK):**
  ```json
  [
    {
      "id": 1,
      "titulo": "Como trocar a tela do notebook",
      "conteudo": "Passo a passo detalhado para abrir a carcaça e substituir o display...",
      "autor_id": 1
    }
  ]
  ```

## 4. Produtos

### Listar todos os produtos à venda
- **Método:** `GET`
- **Rota:** `/api/produtos`
- **Resposta Sucesso (200 OK):**
  ```json
  [
    {
      "id": 1,
      "nomeProduto": "Notebook Dell Inspiron Usado",
      "descricao": "Intel Core i5, 8GB RAM, SSD 246GB. Em ótimo estado.",
      "preco": 1200.00,
      "usuarioID": 2
    }
  ]
  ```

### Cadastrar um produto para venda
(Nota: Devido à simplificação do escopo do MVP, esta rota não exige cabeçalhos de Token JWT. O ID do usuário anunciante deve ser enviado diretamente no corpo).
- **Método:** `POST`
- **Rota:** `/api/produtos`
- **Corpo da Requisição (Payload):**
  ```json
  {
    "nomeProduto": "Notebook Dell Inspiron Usado",
    "descricao": "Intel Core i5, 8GB RAM, SSD 246GB. Em ótimo estado.",
    "preco": 1200.00,
    "usuarioId": 2
  }
  ```
- **Resposta Sucesso (201 Created):**
  ```json
  {
    "id": 1,
    "mensagem": "Produto cadastrado com sucesso!",
    "produto": "Notebook Dell Inspiron Usado",
    "descricao": "Intel Core i5, 8GB RAM, SSD 246GB. Em ótimo estado.",
    "preco": 1200.00,
    "autorId": 2
  }
  ```

## Orientações
1. **Tratamento de Erros:** Qualquer erro (falta de campo obrigatório, credenciais incorretas, erro interno de banco) retornará o status HTTP correspondente e um objeto JSON seguindo o padrão:
  ```json
  { "error": "Mensagem detalhada do erro aqui." }
  ```
2. **Integração Front-end:** As requisições do front-end podem ser feitas nativamente usando `fetch(url)` com `async/await`. Lembrem-se de enviar o cabeçalho `"Content-Type": "application/json"` em todas as requisições do tipo `POST`.
3. **Gerenciamento do Estado do Usuário:** Como não utilizaremos sessões criptografadas por JWT, o front-end pode guardar o `id` e o `nome` do usuário retornado no login dentro do `localStorage` ou `sessionStorage` para saber quem está navegando e enviar o `usuarioId` correto ao postar produtos.