## How to run (development)

1. Copy `.env.example` to `.env` and edit values if needed.
2. Run with Docker Compose:
```bash
docker-compose up --build
```
3. API will be available at `http://localhost:3000`.

## Scripts

- `npm run dev` - start dev server with ts-node-dev
- `npm run build` - compile TypeScript to `dist/`
- `npm run start` - run built app

## What's included

- Basic authentication (JWT)
- Entities: Usuario, Paciente, Profissional, Consulta, Prontuario
- Basic controllers and services for auth, pacientes, consultas
- Docker and docker-compose for local development

## Notes

This scaffold provides a complete starting point. You still must:
- Add tests
- Harden security and production settings
- Add migrations or let TypeORM synchronize (development only)
- Populate docs (OpenAPI) and finalize the PDF report
