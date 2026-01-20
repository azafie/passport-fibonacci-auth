
# Passport Fibonacci Auth API

Sistema de autenticação completo baseado em Node.js, SQLite, JWT e uma regra criptográfica inspirada na sequência de Fibonacci.

## Visão Geral
- Criação de usuários
- Login com JWT
- Rotas protegidas
- Senhas transformadas matematicamente
- Banco SQLite
- Frontend simples para testes

## Tecnologias
- Node.js
- Express
- SQLite
- JWT
- dotenv
- PM2

## Estrutura
```
passport-fibo/
 ├─ .env
 ├─ server.js
 ├─ db.js
 ├─ cipher.js
 ├─ controllers/
 │   └─ authController.js
 └─ public/
     └─ index.html
```

## Configuração (.env)
```
FIB_K1=9
FIB_K2=2
JWT_SECRET=chave_secreta
PORT=3000
```

## Instalação
```
npm install
node server.js
```

## Endpoints

### POST /register
Body:
```
{ "user": "nome", "password": "senha" }
```

### POST /login
Body:
```
{ "user": "nome", "password": "senha" }
```

### GET /protected
Header:
```
Authorization: TOKEN_JWT
```

## Conceito
A senha nunca é armazenada em texto puro. Ela é transformada usando uma regra baseada na sequência de Fibonacci definida por uma chave mestra no .env.

A chave não é o número.  
A chave é a regra.
