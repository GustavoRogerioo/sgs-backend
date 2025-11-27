CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS usuario (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  senha_hash text NOT NULL,
  role text NOT NULL DEFAULT 'patient',
  ativo boolean DEFAULT true,
  criado_em timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS paciente (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  cpf text UNIQUE NOT NULL,
  data_nascimento date,
  contato jsonb,
  historico_medico jsonb,
  consentimento_lgpd boolean DEFAULT false,
  criado_em timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS profissional (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  crm text UNIQUE NOT NULL,
  especialidade text,
  contato jsonb,
  criado_em timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS consulta (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  paciente_id uuid NOT NULL,
  profissional_id uuid NOT NULL,
  data_hora timestamptz NOT NULL,
  status text DEFAULT 'agendada',
  motivo text,
  criado_em timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS prontuario (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  paciente_id uuid NOT NULL,
  profissional_id uuid NOT NULL,
  notas jsonb NOT NULL,
  criado_em timestamptz DEFAULT now()
);
