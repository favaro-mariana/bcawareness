-- =============================================================================
-- BC AWARENESS — Schema PostgreSQL (Produção)
-- =============================================================================
-- Correspondência com db.json (JSON Server):
--
--  db.json entity            → tabela(s) SQL
--  ─────────────────────────────────────────────────────────────────────────
--  usuarios                  → usuarios
--  planos_saude              → planos_saude
--  hospitais                 → hospitais
--    .tipo_atendimento[]     →   tipos_atendimento_hospital  (normalizado)
--    .convenios_aceitos[]    →   convenios + hospital_convenios (normalizado)
--    .especialidades[]       →   especialidades + hospital_especialidades (normalizado)
--    .servicos[]             →   servicos + hospital_servicos (normalizado)
--  avaliacoes_hospitais      → avaliacoes_hospitais
--  agendamentos              → agendamentos
--  mensagens_contato         → mensagens_contato
--  depoimentos               → depoimentos
--  artigos_blog              → artigos_blog
--  perguntas_frequentes      → perguntas_frequentes
--  glossario                 → glossario
--  lembretes                 → lembretes
--  diario_saude              → diario_saude
--  resultados_teste_risco    → resultados_teste_risco
--                              (.respostas armazenado como jsonb)
-- =============================================================================

-- -----------------------------------------------------------------------------
-- TABELAS BASE (sem dependências externas)
-- -----------------------------------------------------------------------------

CREATE TABLE planos_saude (
  id        SERIAL        PRIMARY KEY,
  nome      VARCHAR(150)  NOT NULL,
  operadora VARCHAR(150)
);

CREATE TABLE usuarios (
  id               SERIAL       PRIMARY KEY,
  nome             VARCHAR(150) NOT NULL,
  email            VARCHAR(255) UNIQUE NOT NULL,
  senha            VARCHAR(255) NOT NULL,
  telefone         VARCHAR(20),
  data_nascimento  DATE,
  plano_saude_id   INTEGER      REFERENCES planos_saude(id) ON DELETE SET NULL,
  admin            BOOLEAN      DEFAULT FALSE,
  ativo            BOOLEAN      DEFAULT TRUE,
  created_at       TIMESTAMP    DEFAULT NOW()
);

CREATE TABLE hospitais (
  id                   SERIAL        PRIMARY KEY,
  nome                 VARCHAR(255)  NOT NULL,
  endereco             VARCHAR(255),
  bairro               VARCHAR(100),
  cidade               VARCHAR(100)  NOT NULL,
  estado               CHAR(2)       NOT NULL,
  cep                  VARCHAR(10),
  telefone             VARCHAR(20),
  email                VARCHAR(255),
  website              VARCHAR(255),
  latitude             NUMERIC(10,7),
  longitude            NUMERIC(10,7),
  horario_funcionamento VARCHAR(255),
  avaliacao_media      NUMERIC(3,2)  DEFAULT 0,
  total_avaliacoes     INTEGER       DEFAULT 0,
  foto_url             VARCHAR(500),
  ativo                BOOLEAN       DEFAULT TRUE,
  created_at           TIMESTAMP     DEFAULT NOW()
);

-- -----------------------------------------------------------------------------
-- TABELAS DE NORMALIZAÇÃO DOS ARRAYS DO JSON
-- (tipo_atendimento, convenios_aceitos, especialidades, servicos)
-- -----------------------------------------------------------------------------

-- Corresponde ao campo .tipo_atendimento[] do db.json
CREATE TABLE tipos_atendimento_hospital (
  id          SERIAL      PRIMARY KEY,
  hospital_id INTEGER     NOT NULL REFERENCES hospitais(id) ON DELETE CASCADE,
  tipo        VARCHAR(10) NOT NULL CHECK (tipo IN ('SUS', 'convenio')),
  CONSTRAINT uq_hospital_tipo UNIQUE (hospital_id, tipo)
);

-- Tabela de domínio de convênios
-- Corresponde aos valores do array .convenios_aceitos[] do db.json
CREATE TABLE convenios (
  id   SERIAL       PRIMARY KEY,
  nome VARCHAR(150) NOT NULL UNIQUE
);

-- Relacionamento N:N hospital ↔ convenio
-- Corresponde ao campo .convenios_aceitos[] do db.json
CREATE TABLE hospital_convenios (
  id          SERIAL  PRIMARY KEY,
  hospital_id INTEGER NOT NULL REFERENCES hospitais(id) ON DELETE CASCADE,
  convenio_id INTEGER NOT NULL REFERENCES convenios(id) ON DELETE CASCADE,
  CONSTRAINT uq_hospital_convenio UNIQUE (hospital_id, convenio_id)
);

-- Tabela de domínio de especialidades
-- Corresponde aos valores do array .especialidades[] do db.json
CREATE TABLE especialidades (
  id   SERIAL       PRIMARY KEY,
  nome VARCHAR(150) NOT NULL UNIQUE
);

-- Relacionamento N:N hospital ↔ especialidade
-- Corresponde ao campo .especialidades[] do db.json
CREATE TABLE hospital_especialidades (
  id               SERIAL  PRIMARY KEY,
  hospital_id      INTEGER NOT NULL REFERENCES hospitais(id) ON DELETE CASCADE,
  especialidade_id INTEGER NOT NULL REFERENCES especialidades(id) ON DELETE CASCADE,
  CONSTRAINT uq_hospital_especialidade UNIQUE (hospital_id, especialidade_id)
);

-- Tabela de domínio de serviços
-- Corresponde aos valores do array .servicos[] do db.json
CREATE TABLE servicos (
  id   SERIAL       PRIMARY KEY,
  nome VARCHAR(150) NOT NULL UNIQUE
);

-- Relacionamento N:N hospital ↔ serviço
-- Corresponde ao campo .servicos[] do db.json
CREATE TABLE hospital_servicos (
  id          SERIAL  PRIMARY KEY,
  hospital_id INTEGER NOT NULL REFERENCES hospitais(id) ON DELETE CASCADE,
  servico_id  INTEGER NOT NULL REFERENCES servicos(id) ON DELETE CASCADE,
  CONSTRAINT uq_hospital_servico UNIQUE (hospital_id, servico_id)
);

-- -----------------------------------------------------------------------------
-- DEMAIS TABELAS
-- -----------------------------------------------------------------------------

CREATE TABLE avaliacoes_hospitais (
  id          SERIAL    PRIMARY KEY,
  hospital_id INTEGER   NOT NULL REFERENCES hospitais(id) ON DELETE CASCADE,
  usuario_id  INTEGER   NOT NULL REFERENCES usuarios(id)  ON DELETE CASCADE,
  nota        INTEGER   NOT NULL CHECK (nota BETWEEN 1 AND 5),
  comentario  TEXT,
  created_at  TIMESTAMP DEFAULT NOW(),
  CONSTRAINT uq_avaliacao_usuario_hospital UNIQUE (hospital_id, usuario_id)
);

CREATE TABLE agendamentos (
  id           SERIAL      PRIMARY KEY,
  hospital_id  INTEGER     NOT NULL REFERENCES hospitais(id),
  usuario_id   INTEGER     REFERENCES usuarios(id) ON DELETE SET NULL,
  nome         VARCHAR(150) NOT NULL,
  email        VARCHAR(255) NOT NULL,
  telefone     VARCHAR(20),
  data_desejada DATE,
  horario      VARCHAR(10),
  tipo_consulta VARCHAR(100),
  status       VARCHAR(20) DEFAULT 'pendente' CHECK (status IN ('pendente', 'confirmado', 'cancelado')),
  created_at   TIMESTAMP   DEFAULT NOW()
);

CREATE TABLE mensagens_contato (
  id         SERIAL       PRIMARY KEY,
  nome       VARCHAR(150) NOT NULL,
  email      VARCHAR(255) NOT NULL,
  assunto    VARCHAR(255),
  mensagem   TEXT         NOT NULL,
  lida       BOOLEAN      DEFAULT FALSE,
  created_at TIMESTAMP    DEFAULT NOW()
);

CREATE TABLE depoimentos (
  id         SERIAL       PRIMARY KEY,
  usuario_id INTEGER      REFERENCES usuarios(id) ON DELETE SET NULL,
  titulo     VARCHAR(255),
  texto      TEXT         NOT NULL,
  status     VARCHAR(20)  DEFAULT 'pendente' CHECK (status IN ('pendente', 'aprovado', 'rejeitado')),
  created_at TIMESTAMP    DEFAULT NOW()
);

CREATE TABLE artigos_blog (
  id          SERIAL       PRIMARY KEY,
  titulo      VARCHAR(255) NOT NULL,
  imagem_capa VARCHAR(500),
  resumo      TEXT,
  conteudo    TEXT,
  categoria   VARCHAR(100),
  autor       VARCHAR(150),
  publicado   BOOLEAN      DEFAULT FALSE,
  created_at  TIMESTAMP    DEFAULT NOW()
);

CREATE TABLE perguntas_frequentes (
  id        SERIAL       PRIMARY KEY,
  pergunta  VARCHAR(500) NOT NULL,
  resposta  TEXT         NOT NULL,
  categoria VARCHAR(100)
);

CREATE TABLE glossario (
  id        SERIAL       PRIMARY KEY,
  termo     VARCHAR(150) NOT NULL UNIQUE,
  definicao TEXT         NOT NULL,
  letra     CHAR(1)
);

CREATE TABLE lembretes (
  id                 SERIAL       PRIMARY KEY,
  usuario_id         INTEGER      NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  tipo_exame         VARCHAR(150),
  data_lembrete      DATE,
  email_notificacao  VARCHAR(255),
  ativo              BOOLEAN      DEFAULT TRUE
);

CREATE TABLE diario_saude (
  id               SERIAL       PRIMARY KEY,
  usuario_id       INTEGER      NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  tipo_exame       VARCHAR(150),
  data_realizacao  DATE,
  local_realizacao VARCHAR(255),
  observacoes      TEXT,
  created_at       TIMESTAMP    DEFAULT NOW()
);

-- .respostas do db.json é um objeto livre → armazenado como jsonb
CREATE TABLE resultados_teste_risco (
  id         SERIAL      PRIMARY KEY,
  usuario_id INTEGER     REFERENCES usuarios(id) ON DELETE SET NULL,
  respostas  JSONB       NOT NULL,
  nivel_risco VARCHAR(10) NOT NULL CHECK (nivel_risco IN ('baixo', 'moderado', 'alto')),
  created_at TIMESTAMP   DEFAULT NOW()
);

-- -----------------------------------------------------------------------------
-- ÍNDICES DE PERFORMANCE
-- -----------------------------------------------------------------------------

CREATE INDEX idx_usuarios_email            ON usuarios(email);
CREATE INDEX idx_hospitais_cidade_estado   ON hospitais(cidade, estado);
CREATE INDEX idx_avaliacoes_hospital_id    ON avaliacoes_hospitais(hospital_id);
CREATE INDEX idx_diario_usuario_id         ON diario_saude(usuario_id);
CREATE INDEX idx_lembretes_usuario_id      ON lembretes(usuario_id);
CREATE INDEX idx_depoimentos_status        ON depoimentos(status);
CREATE INDEX idx_artigos_publicado         ON artigos_blog(publicado);
