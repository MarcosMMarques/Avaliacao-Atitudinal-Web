-- =============================================================================
-- Ethos — DDL PostgreSQL (Artefato 2 · Diagrama Entidade-Relacionamento)
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE usuarios (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome VARCHAR(150) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    senha_hash TEXT NOT NULL,
    ativo BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_usuarios_email ON usuarios(email);

CREATE TABLE turmas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome VARCHAR(80) NOT NULL,
    serie CHAR(1) NOT NULL CHECK (serie IN ('A', 'B', 'C', 'D')),
    ano_letivo INTEGER NOT NULL,
    turno VARCHAR(20) NOT NULL,
    ativa BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT uq_turma_nome_serie_ano UNIQUE (nome, serie, ano_letivo)
);
CREATE INDEX idx_turmas_ano_ativa ON turmas(ano_letivo, ativa);

CREATE TABLE alunos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_id UUID NOT NULL UNIQUE REFERENCES usuarios(id) ON DELETE CASCADE,
    turma_id UUID NOT NULL REFERENCES turmas(id) ON DELETE RESTRICT,
    matricula VARCHAR(30) NOT NULL UNIQUE,
    turma_codigo VARCHAR(30) NOT NULL,
    status VARCHAR(20) NOT NULL CHECK (status IN ('active', 'in_monitoring', 'transferred', 'inactive')),
    nivel_alerta VARCHAR(15) NOT NULL DEFAULT 'NORMAL' CHECK (nivel_alerta IN ('NORMAL', 'ATENCAO', 'PRIORITARIO')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_alunos_turma_id ON alunos(turma_id);
CREATE INDEX idx_alunos_status ON alunos(status);
CREATE INDEX idx_alunos_nivel_alerta ON alunos(nivel_alerta);

CREATE TABLE professores (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_id UUID NOT NULL UNIQUE REFERENCES usuarios(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE coordenadores (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_id UUID NOT NULL UNIQUE REFERENCES usuarios(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE responsaveis (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_id UUID NOT NULL UNIQUE REFERENCES usuarios(id) ON DELETE CASCADE,
    telefone VARCHAR(25) NOT NULL,
    parentesco VARCHAR(40) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE responsaveis_alunos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    responsavel_id UUID NOT NULL REFERENCES responsaveis(id) ON DELETE CASCADE,
    aluno_id UUID NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT uq_responsavel_aluno UNIQUE (responsavel_id, aluno_id)
);
CREATE INDEX idx_resp_alunos_aluno ON responsaveis_alunos(aluno_id);

CREATE TABLE disciplinas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    codigo VARCHAR(20) NOT NULL UNIQUE,
    nome VARCHAR(120) NOT NULL,
    carga_horaria INTEGER NOT NULL CHECK (carga_horaria > 0),
    ativa BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_disciplinas_nome ON disciplinas(nome);

CREATE TABLE ofertas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    turma_id UUID NOT NULL REFERENCES turmas(id) ON DELETE RESTRICT,
    disciplina_id UUID NOT NULL REFERENCES disciplinas(id) ON DELETE RESTRICT,
    professor_id UUID NOT NULL REFERENCES professores(id) ON DELETE RESTRICT,
    ano_letivo INTEGER NOT NULL,
    periodo_letivo SMALLINT NOT NULL CHECK (periodo_letivo BETWEEN 1 AND 4),
    horario VARCHAR(60) NOT NULL,
    ativa BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT uq_oferta_turma_disc_bim UNIQUE (turma_id, disciplina_id, ano_letivo, periodo_letivo)
);
CREATE INDEX idx_ofertas_turma_id ON ofertas(turma_id);
CREATE INDEX idx_ofertas_professor_id ON ofertas(professor_id);
CREATE INDEX idx_ofertas_disciplina_id ON ofertas(disciplina_id);

CREATE TABLE categorias (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    coordenador_id UUID REFERENCES coordenadores(id) ON DELETE SET NULL,
    nome VARCHAR(80) NOT NULL UNIQUE,
    descricao TEXT NOT NULL,
    ordem_exibicao SMALLINT NOT NULL,
    ativa BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_categorias_ordem_ativa ON categorias(ativa, ordem_exibicao);

CREATE TABLE avaliacoes_atitudinais (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    turma_id UUID NOT NULL REFERENCES turmas(id) ON DELETE RESTRICT,
    aluno_id UUID NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
    professor_id UUID NOT NULL REFERENCES professores(id) ON DELETE RESTRICT,
    categoria_id UUID NOT NULL REFERENCES categorias(id) ON DELETE RESTRICT,
    data_avaliacao DATE NOT NULL,
    tipo_observacao VARCHAR(25) NOT NULL CHECK (tipo_observacao IN ('DESTAQUE', 'EM_DESENVOLVIMENTO', 'PRECISA_DE_APOIO')),
    observacao TEXT,
    desfeita BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_avaliacoes_aluno_data ON avaliacoes_atitudinais(aluno_id, data_avaliacao);
CREATE INDEX idx_avaliacoes_turma_data ON avaliacoes_atitudinais(turma_id, data_avaliacao);
CREATE INDEX idx_avaliacoes_categoria ON avaliacoes_atitudinais(categoria_id);
CREATE INDEX idx_avaliacoes_professor ON avaliacoes_atitudinais(professor_id);

CREATE TABLE pareceres_estudantes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    avaliacao_id UUID NOT NULL UNIQUE REFERENCES avaliacoes_atitudinais(id) ON DELETE CASCADE,
    aluno_id UUID NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
    conteudo TEXT NOT NULL,
    data_envio TIMESTAMPTZ NOT NULL DEFAULT now(),
    lido_pelo_professor BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_pareceres_aluno_id ON pareceres_estudantes(aluno_id);

CREATE TABLE autoavaliacoes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    aluno_id UUID NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
    professor_id UUID NOT NULL REFERENCES professores(id) ON DELETE RESTRICT,
    periodo_referencia VARCHAR(50) NOT NULL,
    data_aplicacao DATE NOT NULL,
    data_resposta TIMESTAMPTZ,
    concluida BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_autoaval_aluno_periodo ON autoavaliacoes(aluno_id, periodo_referencia);

CREATE TABLE itens_autoavaliacao (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    autoavaliacao_id UUID NOT NULL REFERENCES autoavaliacoes(id) ON DELETE CASCADE,
    categoria_id UUID NOT NULL REFERENCES categorias(id) ON DELETE RESTRICT,
    nivel_percebido VARCHAR(25) NOT NULL CHECK (nivel_percebido IN ('DESTAQUE', 'EM_DESENVOLVIMENTO', 'PRECISA_DE_APOIO')),
    reflexao TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT uq_item_autoaval_cat UNIQUE (autoavaliacao_id, categoria_id)
);

CREATE TABLE devolutivas_individuais (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    professor_id UUID NOT NULL REFERENCES professores(id) ON DELETE RESTRICT,
    aluno_id UUID NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
    ponto_forte TEXT NOT NULL,
    proximo_passo TEXT NOT NULL,
    compartilhada_com_responsaveis BOOLEAN NOT NULL DEFAULT false,
    ciente_responsavel BOOLEAN NOT NULL DEFAULT false,
    data_ciencia_responsavel TIMESTAMPTZ,
    data_envio TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_devolutivas_aluno_id ON devolutivas_individuais(aluno_id);

CREATE TABLE devolutivas_responsaveis (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    devolutiva_id UUID NOT NULL REFERENCES devolutivas_individuais(id) ON DELETE CASCADE,
    responsavel_id UUID NOT NULL REFERENCES responsaveis(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT uq_devolutiva_responsavel UNIQUE (devolutiva_id, responsavel_id)
);

CREATE TABLE sinais_alerta_precoce (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    aluno_id UUID NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
    categoria_id UUID NOT NULL REFERENCES categorias(id) ON DELETE RESTRICT,
    regra_acionada VARCHAR(160) NOT NULL,
    quantidade_registros_apoio INTEGER NOT NULL CHECK (quantidade_registros_apoio >= 2),
    janela_semanas SMALLINT NOT NULL DEFAULT 4,
    ativo BOOLEAN NOT NULL DEFAULT true,
    data_deteccao TIMESTAMPTZ NOT NULL DEFAULT now(),
    data_encerramento TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_sinais_aluno_ativo ON sinais_alerta_precoce(aluno_id, ativo);

CREATE TABLE intervencoes_pedagogicas (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    aluno_id UUID NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
    coordenador_id UUID NOT NULL REFERENCES coordenadores(id) ON DELETE RESTRICT,
    nivel VARCHAR(25) NOT NULL CHECK (nivel IN ('NIVEL_1_UNIVERSAL', 'NIVEL_2_DIRECIONADO', 'NIVEL_3_INTENSIVO')),
    descricao_acao TEXT NOT NULL,
    encaminhamento TEXT,
    status VARCHAR(20) NOT NULL CHECK (status IN ('PLANEJADA', 'EM_ANDAMENTO', 'CONCLUIDA')),
    data_inicio DATE NOT NULL,
    data_conclusao DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_intervencoes_aluno_status ON intervencoes_pedagogicas(aluno_id, status);

CREATE TABLE registros_auditoria (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    aluno_id UUID NOT NULL REFERENCES alunos(id) ON DELETE CASCADE,
    coordenador_id UUID NOT NULL REFERENCES coordenadores(id) ON DELETE RESTRICT,
    acao_realizada VARCHAR(120) NOT NULL,
    justificativa_acesso TEXT NOT NULL,
    perfil_acesso VARCHAR(50) NOT NULL,
    data_hora TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_auditoria_aluno_created ON registros_auditoria(aluno_id, created_at);
