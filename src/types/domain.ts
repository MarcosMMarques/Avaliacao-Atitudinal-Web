/**
 * Artefato 3 — Tipos de Domínio do Sistema Ethos (Avaliação Atitudinal Formativa)
 * Fonte única da verdade derivada do Diagrama de Classes (UML) e do DER (PostgreSQL).
 */

/**
 * Representação de carimbo de tempo em formato ISO 8601 UTC com sufixo Z
 * (ex.: "2026-03-15T14:30:00.000Z").
 */
export type ISODateTimeString = string;

/**
 * Representação de data civil no formato ISO 8601 (YYYY-MM-DD).
 */
export type ISODateString = string;

/**
 * Identificador único universal (UUID v4).
 */
export type UUID = string;

/**
 * Contrato obrigatório de retorno para todas as Server Actions do sistema.
 * Força o discriminante booleano `ok` antes do acesso ao dado ou ao erro.
 */
export type ActionResult<T> =
  | {
      readonly ok: true;
      readonly data: T;
    }
  | {
      readonly ok: false;
      readonly error: string;
      readonly fieldErrors?: Readonly<Record<string, readonly string[]>>;
    };

// ============================================================================
// Enumerações do Domínio (Modeladas como Uniões de Literais)
// ============================================================================

/**
 * Série da turma conforme o modelo de domínio: A, B, C ou D.
 */
export type ClassSeries = "A" | "B" | "C" | "D";

/**
 * Período letivo (bimestre de 1 a 4).
 */
export type AcademicPeriod = 1 | 2 | 3 | 4;

/**
 * Status cadastral e pedagógico do estudante na instituição.
 * Inclui os três estados fundamentais exigidos pela camada mock ('active', 'inactive', 'transferred')
 * e o estado de acompanhamento pedagógico ('in_monitoring') do domínio Ethos.
 */
export type StudentStatus =
  | "active"
  | "in_monitoring"
  | "transferred"
  | "inactive";

/**
 * Nível de alerta precoce puramente atitudinal do estudante.
 */
export type AlertLevel = "NORMAL" | "ATENCAO" | "PRIORITARIO";

/**
 * Tipo fixo de observação atitudinal (não configurável pela escola).
 */
export type AttitudeScore =
  | "DESTAQUE"
  | "EM_DESENVOLVIMENTO"
  | "PRECISA_DE_APOIO";

export type ObservationType = AttitudeScore;

/**
 * Nível de intervenção pedagógica no modelo MTSS (Multi-Tiered System of Supports).
 */
export type InterventionLevelMTSS =
  | "NIVEL_1_UNIVERSAL"
  | "NIVEL_2_DIRECIONADO"
  | "NIVEL_3_INTENSIVO";

/**
 * Status de andamento de uma intervenção pedagógica.
 */
export type InterventionStatus = "PLANEJADA" | "EM_ANDAMENTO" | "CONCLUIDA";

/**
 * Perfil de usuário autenticado no sistema.
 */
export type UserRole = "STUDENT" | "TEACHER" | "COORDINATOR" | "GUARDIAN";

// ============================================================================
// Hierarquia de Usuários (Usuario -> Aluno, Professor, Coordenador, Responsavel)
// ============================================================================

/**
 * Classe base abstrata `Usuario` (tabela `usuarios`).
 * Contém todos os atributos comuns de autenticação e identificação.
 */
export type User = {
  readonly id: UUID;
  readonly name: string;
  readonly email: string;
  readonly passwordHash?: string;
  readonly active: boolean;
  readonly createdAt: ISODateTimeString;
  readonly updatedAt: ISODateTimeString;
};

/**
 * Entidade central `Aluno (Student)` (tabela `alunos` + herança de `usuarios`).
 * Contém exclusivamente os atributos delimitados pela equipe (sem nota e sem frequência).
 */
export type Student = {
  readonly id: UUID;
  readonly userId: UUID;
  readonly classGroupId: UUID;
  readonly name: string;
  readonly email: string;
  readonly registration: string;
  readonly className: string;
  readonly classSeries: ClassSeries;
  readonly status: StudentStatus;
  readonly alertLevel: AlertLevel;
  readonly active: boolean;
  readonly createdAt: ISODateTimeString;
  readonly updatedAt: ISODateTimeString;
};

/**
 * Entidade `Professor` (tabela `professores` + herança de `usuarios`).
 * Conforme definição do modelo de domínio, não possui atributos próprios além dos herdados de `Usuario`.
 */
export type Teacher = {
  readonly id: UUID;
  readonly userId: UUID;
  readonly name: string;
  readonly email: string;
  readonly active: boolean;
  readonly createdAt: ISODateTimeString;
  readonly updatedAt: ISODateTimeString;
};

/**
 * Entidade `Coordenador` (tabela `coordenadores` + herança de `usuarios`).
 * Conforme definição do modelo de domínio, não possui atributos próprios além dos herdados de `Usuario`.
 */
export type Coordinator = {
  readonly id: UUID;
  readonly userId: UUID;
  readonly name: string;
  readonly email: string;
  readonly active: boolean;
  readonly createdAt: ISODateTimeString;
  readonly updatedAt: ISODateTimeString;
};

/**
 * Entidade `Responsavel` (tabela `responsaveis` + herança de `usuarios`).
 */
export type Guardian = {
  readonly id: UUID;
  readonly userId: UUID;
  readonly name: string;
  readonly email: string;
  readonly phone: string;
  readonly relationship: string;
  readonly active: boolean;
  readonly createdAt: ISODateTimeString;
  readonly updatedAt: ISODateTimeString;
};

/**
 * Vínculo associativo N:N entre `Responsavel` e `Aluno` (tabela `responsaveis_alunos`).
 */
export type GuardianStudentLink = {
  readonly id: UUID;
  readonly guardianId: UUID;
  readonly studentId: UUID;
  readonly createdAt: ISODateTimeString;
};

// ============================================================================
// Núcleo Acadêmico e Avaliação Atitudinal
// (Turma, Disciplina, Oferta, Categoria, AvaliacaoAtitudinal)
// ============================================================================

/**
 * Entidade `Turma` (tabela `turmas`).
 */
export type ClassGroup = {
  readonly id: UUID;
  readonly name: string;
  readonly series: ClassSeries;
  readonly academicYear: number;
  readonly shift: string;
  readonly active: boolean;
  readonly createdAt: ISODateTimeString;
  readonly updatedAt: ISODateTimeString;
};

/**
 * Entidade `Disciplina` (tabela `disciplinas`).
 */
export type Subject = {
  readonly id: UUID;
  readonly code: string;
  readonly name: string;
  readonly workloadHours: number;
  readonly active: boolean;
  readonly createdAt: ISODateTimeString;
  readonly updatedAt: ISODateTimeString;
};

/**
 * Entidade `Oferta` (tabela `ofertas`).
 * Conecta 1 `Turma`, 1 `Disciplina` e 1 `Professor` em um `periodoLetivo` (bimestre 1..4).
 */
export type CourseOffering = {
  readonly id: UUID;
  readonly classGroupId: UUID;
  readonly subjectId: UUID;
  readonly teacherId: UUID;
  readonly academicYear: number;
  readonly academicPeriod: AcademicPeriod;
  readonly schedule: string;
  readonly active: boolean;
  readonly createdAt: ISODateTimeString;
  readonly updatedAt: ISODateTimeString;
};

/**
 * Entidade `Categoria` (tabela `categorias`).
 * Representa as dimensões atitudinais observadas pela escola
 * (Responsabilidade, Colaboração, Autonomia, Participação, Respeito e convivência).
 */
export type AttitudeCategory = {
  readonly id: UUID;
  readonly coordinatorId: UUID | null;
  readonly name: string;
  readonly description: string;
  readonly displayOrder: number;
  readonly active: boolean;
  readonly createdAt: ISODateTimeString;
  readonly updatedAt: ISODateTimeString;
};

/**
 * Entidade `AvaliacaoAtitudinal` (tabela `avaliacoes_atitudinais`).
 * Registra o encontro entre `Turma`, `Aluno`, `Professor` e `Categoria` em uma data específica.
 */
export type AttitudinalAssessment = {
  readonly id: UUID;
  readonly classGroupId: UUID;
  readonly studentId: UUID;
  readonly teacherId: UUID;
  readonly categoryId: UUID;
  readonly assessmentDate: ISODateString;
  readonly observationType: AttitudeScore;
  readonly observation: string | null;
  readonly undone: boolean;
  readonly createdAt: ISODateTimeString;
  readonly updatedAt: ISODateTimeString;
};

// ============================================================================
// Entidades ao Redor do Núcleo
// ============================================================================

/**
 * Entidade `ParecerEstudante` (tabela `pareceres_estudantes`).
 * Parecer anexado pelo estudante a uma avaliação (sempre somente leitura, sem chat).
 */
export type StudentOpinion = {
  readonly id: UUID;
  readonly assessmentId: UUID;
  readonly studentId: UUID;
  readonly content: string;
  readonly submittedAt: ISODateTimeString;
  readonly readByTeacher: boolean;
  readonly createdAt: ISODateTimeString;
  readonly updatedAt: ISODateTimeString;
};

/**
 * Entidade `Autoavaliacao` (tabela `autoavaliacoes`).
 */
export type SelfAssessment = {
  readonly id: UUID;
  readonly studentId: UUID;
  readonly teacherId: UUID;
  readonly referencePeriod: string;
  readonly appliedDate: ISODateString;
  readonly answeredAt: ISODateTimeString | null;
  readonly completed: boolean;
  readonly createdAt: ISODateTimeString;
  readonly updatedAt: ISODateTimeString;
};

/**
 * Entidade `ItemAutoavaliacao` (tabela `itens_autoavaliacao`).
 */
export type SelfAssessmentItem = {
  readonly id: UUID;
  readonly selfAssessmentId: UUID;
  readonly categoryId: UUID;
  readonly perceivedLevel: AttitudeScore;
  readonly reflection: string | null;
  readonly createdAt: ISODateTimeString;
  readonly updatedAt: ISODateTimeString;
};

/**
 * Entidade `DevolutivaIndividual` (tabela `devolutivas_individuais`).
 */
export type IndividualFeedback = {
  readonly id: UUID;
  readonly teacherId: UUID;
  readonly studentId: UUID;
  readonly strengthPoint: string;
  readonly nextStep: string;
  readonly sharedWithGuardians: boolean;
  readonly guardianAcknowledged: boolean;
  readonly guardianAcknowledgedAt: ISODateTimeString | null;
  readonly sentAt: ISODateTimeString;
  readonly createdAt: ISODateTimeString;
  readonly updatedAt: ISODateTimeString;
};

/**
 * Vínculo associativo N:N entre `DevolutivaIndividual` e `Responsavel` (tabela `devolutivas_responsaveis`).
 */
export type FeedbackGuardianLink = {
  readonly id: UUID;
  readonly feedbackId: UUID;
  readonly guardianId: UUID;
  readonly createdAt: ISODateTimeString;
};

/**
 * Entidade `SinalAlertaPrecoce` (tabela `sinais_alerta_precoce`).
 * Exclusivamente ligado a uma `Categoria` atitudinal (sem nota e sem frequência).
 */
export type EarlyWarningSignal = {
  readonly id: UUID;
  readonly studentId: UUID;
  readonly categoryId: UUID;
  readonly triggeredRule: string;
  readonly supportRecordsCount: number;
  readonly windowWeeks: number;
  readonly active: boolean;
  readonly detectedAt: ISODateTimeString;
  readonly closedAt: ISODateTimeString | null;
  readonly createdAt: ISODateTimeString;
  readonly updatedAt: ISODateTimeString;
};

/**
 * Entidade `IntervencaoPedagogica` (tabela `intervencoes_pedagogicas`).
 */
export type PedagogicalIntervention = {
  readonly id: UUID;
  readonly studentId: UUID;
  readonly coordinatorId: UUID;
  readonly level: InterventionLevelMTSS;
  readonly actionDescription: string;
  readonly referral: string | null;
  readonly status: InterventionStatus;
  readonly startDate: ISODateString;
  readonly endDate: ISODateString | null;
  readonly createdAt: ISODateTimeString;
  readonly updatedAt: ISODateTimeString;
};

/**
 * Entidade `RegistroAuditoria` (tabela `registros_auditoria`).
 */
export type AuditLog = {
  readonly id: UUID;
  readonly studentId: UUID;
  readonly coordinatorId: UUID;
  readonly actionPerformed: string;
  readonly accessJustification: string;
  readonly accessProfile: string;
  readonly occurredAt: ISODateTimeString;
  readonly createdAt: ISODateTimeString;
};

// ============================================================================
// Aliases em Português (espelhando literalmente os nomes das classes no UML)
// ============================================================================

export type SerieTurma = ClassSeries;
export type StatusAluno = StudentStatus;
export type NivelAlerta = AlertLevel;
export type TipoObservacao = ObservationType;
export type NivelIntervencaoMTSS = InterventionLevelMTSS;
export type StatusIntervencao = InterventionStatus;

export type Usuario = User;
export type Aluno = Student;
export type Professor = Teacher;
export type Coordenador = Coordinator;
export type Responsavel = Guardian;
export type Turma = ClassGroup;
export type Disciplina = Subject;
export type Oferta = CourseOffering;
export type Categoria = AttitudeCategory;
export type AvaliacaoAtitudinal = AttitudinalAssessment;
export type ParecerEstudante = StudentOpinion;
export type Autoavaliacao = SelfAssessment;
export type ItemAutoavaliacao = SelfAssessmentItem;
export type DevolutivaIndividual = IndividualFeedback;
export type SinalAlertaPrecoce = EarlyWarningSignal;
export type IntervencaoPedagogica = PedagogicalIntervention;
export type RegistroAuditoria = AuditLog;

// ============================================================================
// Type Guards para Narrowing Seguro de Valores Externos (unknown)
// ============================================================================

export function isStudentStatus(value: unknown): value is StudentStatus {
  return (
    value === "active" ||
    value === "in_monitoring" ||
    value === "transferred" ||
    value === "inactive"
  );
}

export function isClassSeries(value: unknown): value is ClassSeries {
  return value === "A" || value === "B" || value === "C" || value === "D";
}

export function isAttitudeScore(value: unknown): value is AttitudeScore {
  return (
    value === "DESTAQUE" ||
    value === "EM_DESENVOLVIMENTO" ||
    value === "PRECISA_DE_APOIO"
  );
}
