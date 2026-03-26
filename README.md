# 🧾 Sistema de Chamados (Helpdesk)

Sistema full stack de gerenciamento de chamados, inspirado em ferramentas como Jira e sistemas de suporte técnico.

---

## 🚀 Tecnologias

### Backend

* Node.js
* Express
* Prisma ORM
* PostgreSQL
* JWT (Autenticação)

### Frontend

* React
* TypeScript
* Tailwind CSS
* Axios

---

## 📌 Funcionalidades

### 🔐 Autenticação

* Login com JWT
* Controle de acesso (USER / ADMIN)

### 🎫 Chamados

* Criar ticket
* Listar tickets
* Visualizar detalhes
* Deletar ticket

### 🔄 Status

* OPEN → IN_PROGRESS → RESOLVED
* Validação de fluxo de status

### 💬 Comentários

* Adicionar comentários
* Histórico por ticket

### 📊 Dashboard

* Contagem dinâmica de tickets:

  * Open
  * In Progress
  * Resolved

---

## ⚙️ Como rodar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/seu-usuario/seu-repo.git
```

---

### 2. Backend

```bash
cd backend
npm install
```

Crie um `.env`:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/seubanco"
JWT_SECRET="sua_chave_secreta"
```

Rodar:

```bash
npx prisma db push
npm run dev
```

---

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 🧱 Estrutura do projeto

```bash
backend/
 ├── controllers/
 ├── routes/
 ├── middlewares/
 ├── prisma/

frontend/
 ├── pages/
 ├── services/
 ├── components/
```

---

## 🖼️ Demonstração

* Dashboard com contagem de tickets
* Página de detalhes com comentários
* Fluxo de status de chamados

---

## 📈 Melhorias futuras

* Kanban board estilo Jira
* Upload de arquivos
* Notificações em tempo real
* Filtro avançado de tickets
* UI mais robusta

---

## 👨‍💻 Autor

Desenvolvido por Guilherme Melo
