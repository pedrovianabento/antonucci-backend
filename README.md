# ANTONUCCI BACKEND - DEPLOY NO RENDER

## 🚀 PASSO A PASSO COMPLETO

### 1️⃣ CRIAR CONTA NO RENDER

1. Acesse: https://render.com
2. Clique em "Get Started for Free"
3. Cadastre-se com sua conta GitHub

---

### 2️⃣ CRIAR BANCO DE DADOS POSTGRESQL

1. No dashboard do Render, clique em **"New +"**
2. Selecione **"PostgreSQL"**
3. Configure:
   - **Name:** `antonucci-db`
   - **Database:** `antonucci`
   - **User:** `antonucci`
   - **Region:** Oregon (US West)
   - **Plan:** Free
4. Clique em **"Create Database"**
5. **AGUARDE** a criação (pode levar 2-3 minutos)
6. Copie a **"Internal Database URL"** (vamos usar depois)

---

### 3️⃣ FAZER UPLOAD DO BACKEND

#### Opção A: Via Git (Recomendado)

1. Crie um repositório no GitHub:
```bash
cd antonucci-backend
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/antonucci-backend.git
git push -u origin main
```

2. No Render, clique em **"New +"** → **"Web Service"**
3. Conecte seu repositório GitHub
4. Configure:
   - **Name:** `antonucci-backend`
   - **Region:** Oregon
   - **Branch:** `main`
   - **Runtime:** Node
   - **Build Command:** `npm install && npm run build && npx prisma generate`
   - **Start Command:** `npm start`

#### Opção B: Upload Direto (Mais rápido)

1. No Render, clique em **"New +"** → **"Web Service"**
2. Selecione **"Upload your code"**
3. Faça upload da pasta `antonucci-backend` como ZIP
4. Configure igual à Opção A

---

### 4️⃣ CONFIGURAR VARIÁVEIS DE AMBIENTE

No Render, vá em **Environment** e adicione:

```
DATABASE_URL=postgresql://antonucci:PASSWORD@HOST:5432/antonucci?schema=public
JWT_SECRET=antonucci-secret-key-2024-minimo-32-caracteres
FRONTEND_URL=https://antonucci-portfolio.vercel.app
NODE_ENV=production
PORT=10000
```

> **IMPORTANTE:** Use a Internal Database URL do PostgreSQL que você criou!

---

### 5️⃣ DEPLOY

1. Clique em **"Create Web Service"**
2. Aguarde o build (pode levar 3-5 minutos)
3. Quando aparecer **"Live"**, seu backend está online!

---

### 6️⃣ CRIAR USUÁRIO ADMIN

1. Acesse: `https://antonucci-backend.onrender.com/api/auth/setup`
2. Isso criará o usuário admin padrão:
   - **Username:** `admin`
   - **Password:** `admin123`

---

### 7️⃣ TESTAR API

Teste no navegador ou Postman:

```
GET https://antonucci-backend.onrender.com/health
```

Deve retornar:
```json
{
  "status": "OK",
  "timestamp": "2024-..."
}
```

---

## 📋 ENDPOINTS DA API

### Autenticação
- `POST /api/auth/login` - Login
- `POST /api/auth/setup` - Criar admin inicial

### Trabalhos (Portfólio)
- `GET /api/works` - Listar todos (público)
- `GET /api/works/:id` - Ver detalhes (público)
- `POST /api/works` - Criar (requer auth)
- `PUT /api/works/:id` - Atualizar (requer auth)
- `DELETE /api/works/:id` - Deletar (requer auth)

---

## 🔗 PRÓXIMO PASSO

Depois que o backend estiver online, configure o frontend na Vercel apontando para:
```
NEXT_PUBLIC_API_URL=https://antonucci-backend.onrender.com/api
```

---

## 🆘 TROUBLESHOOTING

### Erro: "Cannot find module"
- Verifique se rodou `npm install` no build

### Erro: "Database connection failed"
- Verifique se a DATABASE_URL está correta
- Confirme se o PostgreSQL está criado

### Erro: "JWT_SECRET not found"
- Adicione a variável JWT_SECRET nas Environment Variables

---

**Pronto! Seu backend está no ar!** 🎉
