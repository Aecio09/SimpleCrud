# SimpleCrud

Sistema de controle de gastos residenciais.

## Stack

- **Backend:** .NET 8 + EF Core + SQLite
- **Frontend:** React + TypeScript + Bootstrap (Vite)

## Estrutura

```
simpleCrud/
├── Backend/             # API .NET
│   ├── controller/      # endpoints
│   ├── service/         # regras de negócio
│   ├── entitie/         # modelos do banco
│   ├── dataBase/        # DbContext
│   └── Migrations/      # migration EF Core
│
├── front/
│   └── simplecrud/      # React + TypeScript
│       └── src/
│           ├── components/
│           ├── pages/
│           └── services/
│
├── README.md
└── .gitignore
```

## Como rodar

### Backend

```bash
cd Backend
dotnet ef database update
dotnet run
```

A API sobe em `http://localhost:5249`.

### Frontend

```bash
cd front/simplecrud
npm install
npm run dev
```

O Vite sobe em `http://localhost:5173` com proxy de `/api` para o backend.

## Endpoints

| Método | Rota | Descrição |
|---|---|---|
| GET | /api/person | Lista pessoas |
| POST | /api/person | Cria pessoa |
| PUT | /api/person/{id} | Atualiza pessoa |
| DELETE | /api/person/{id} | Remove pessoa (cascade nas transações) |
| GET | /api/person/totals | Totais de receitas/despesas por pessoa |
| GET | /api/transaction | Lista transações |
| POST | /api/transaction | Cria transação |
| PUT | /api/transaction/{id} | Atualiza transação |
| DELETE | /api/transaction/{id} | Remove transação |

## Regras de negócio

- Menores de 18 anos só podem cadastrar **despesas**.
- Ao excluir uma pessoa, todas as suas transações são removidas (cascade).
- Uma transação só pode ser vinculada a uma pessoa existente.
