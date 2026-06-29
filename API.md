"""# Documentação da API - TechRevive

Este documento define os endpoints da API para o projeto TechRevive. Todos os dados devem ser enviados e recebidos no formato **JSON**.

## 1. Autenticação
Base URL: `http://localhost:3000`

### Cadastro de Usuário
- **POST** `/api/auth/cadastro`
- **Payload:**
  ```json
  {
    "nome": "Nome do Usuário",
    "email": "usuario@email.com",
    "senha": "senhaSegura123"
  }
- **Resposta**: `201 Created - {"mensagem": "Usuário criado com sucesso"}`

### Login
- **POST** `/api/auth/login`
- **Payload**:
  ```json
  {
    "email": "usuario@email.com",
    "senha": "senhaSegura123"
  }
- **Resposta**: `200 OK - {"token": "JWT_STRING_AQUI", "usuario": {"nome": "Nome do usuario"}}`

## 2. Componentes (Hardwares)

### Listar todos os componentes
- **GET** `/api/componentes`
- **Resposta**: `200 OK`
  ```json
  [
    { "id": 1, "nome": "SSD Kingston 480GB", "preco": 200.00 },
    { "id": 2, "nome": "Memória RAM 8GB", "preco": 150.00 }
  ]

### Detalhes de um componente
- **GET** `/api/componentes/:id`
- **Resposta**: `200 OK - {"id": 1, "nome": "...", "descricao": "..."}`

## 3. Marketplace

### Criar anúncio de venda (Rota Protegida)
- **POST** `/api/produtos`
- **Headers**: `Authorization: Bearer <seu_token_jwt>`
- **Payload**:
  ```json
  {
    "titulo": "Notebook Usado",
    "preco": 1200.00,
    "descricao": "Em ótimo estado."
  }
- **Resposta**: `201 Created`

## Orientações para a Equipe
1. **Tratamento de Erros:** Qualquer erro (falta de campo, senha incorreta, banco indisponível) deve retornar o statis HTTP correto e o formato JSON: `{"erro": "Descrição do erro aqui"}`.
2. **Desenvolvimento Paralelo:** Enquanto o Dev 1 (Back-end) desenvolve o banco, os Devs 2 e 3 (Front-end) podem utilizar arquivos `db.json` locais para simular as respostas e avançar o design das telas.
3. **Documentação Viva:** Se houver alteração em qualquer nome de campo ou rota, este documento deve ser atualizado imediatamente e toda a equipe deve ser comunicada.