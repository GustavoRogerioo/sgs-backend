Como executar (desenvolvimento)

1 - Copie .env.example para .env e edite os valores se necessário.

2 - Execute com Docker Compose:

docker-compose up --build

3 - A API estará disponível em http://localhost:3000.

Scripts

npm run dev - inicia o servidor de desenvolvimento com ts-node-dev

npm run build - compila o TypeScript para a pasta dist/

npm run start - executa a aplicação já compilada

O que está incluído

Autenticação básica (JWT)

Entidades: Usuário, Paciente, Profissional, Consulta, Prontuário

Controladores e serviços básicos para auth, pacientes e consultas

Docker e docker-compose para desenvolvimento local