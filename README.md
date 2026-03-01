# Assessoria Pró Fitness - Sistema Web

Sistema web moderno para assessoria fitness, baseado no [site assessoriaprofitness.com.br](https://assessoriaprofitness.com.br/). Inclui landing page de vendas, dashboard do aluno, painel do treinador, avaliação física e API REST.

## Stack

- **Backend:** Laravel 12, PHP 8.2+, Sanctum
- **Frontend:** React 19, Vite, Tailwind CSS 4, Axios, Recharts
- **Banco:** SQLite (dev) / MySQL (produção)

## Pré-requisitos

- PHP 8.2+ (XAMPP)
- Node.js 18+
- Composer (ou `composer.phar` na raiz)

## Executando o projeto

### Backend (Laravel)

```bash
cd backend
# Usando PHP do XAMPP:
c:\xampp\php\php.exe ..\composer.phar install
c:\xampp\php\php.exe artisan migrate --force
c:\xampp\php\php.exe artisan db:seed --force
c:\xampp\php\php.exe artisan serve
```

API disponível em: http://localhost:8000

### Frontend (React)

```bash
cd frontend
npm install
npm run dev
```

App disponível em: http://localhost:5173

### Credenciais de teste

- **Aluno:** aluno@teste.com / password
- **Treinador:** coach@profitness.com / password

## Módulos

- **Landing Page** (`/`) – Hero, serviços, planos, contato (WhatsApp)
- **Dashboard do Aluno** (`/aluno`) – Treinos diários
- **Avaliação Física** (`/aluno/avaliacoes`) – Medidas, fotos antes/depois, gráficos
- **Painel do Treinador** (`/treinador`) – Treinos dos alunos

## Estrutura

```
assessoria_pro_fitness/
├── backend/          # Laravel API
│   ├── app/
│   │   ├── Http/Controllers/Api/
│   │   ├── Models/
│   │   ├── Repositories/
│   │   └── Services/
│   └── routes/api.php
├── frontend/         # React SPA
│   └── src/
│       ├── components/
│       ├── contexts/
│       ├── pages/ (landing, auth, student, coach)
│       └── services/
└── README.md
```

## API Endpoints

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | /api/v1/auth/login | Login |
| POST | /api/v1/auth/register | Registro |
| GET | /api/v1/auth/me | Usuário autenticado (auth) |
| GET | /api/v1/workouts | Listar treinos (auth) |
| GET | /api/v1/workouts/{id} | Detalhe do treino (auth) |
| GET | /api/v1/assessments | Listar avaliações (auth) |
| POST | /api/v1/assessments | Criar avaliação (auth) |
| POST | /api/v1/assessments/{id}/photos | Upload foto antes/depois (auth) |
