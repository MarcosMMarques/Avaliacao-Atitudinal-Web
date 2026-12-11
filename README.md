<div align="center"  >
  <h1 align="center" >
    Ethos
    <br />
  </h1>
 <img src="https://skillicons.dev/icons?i=react" alt=""> &nbsp;
 <img src="https://skillicons.dev/icons?i=ts" alt=""> &nbsp;
 <img src="https://skillicons.dev/icons?i=supabase" alt=""> &nbsp;
 <img src="https://skillicons.dev/icons?i=postgres" alt=""> &nbsp;
</div>

> **Ethos** - Sistema de Avaliação Atitudinal Formativa </br>
> **Disciplina:** Desenvolvimento Web </br>
> **Instituição:** IFNMG (Instituto Federal do Norte de Minas Gerais)

---

## 1. Descrição do Sistema e Escopo da Equipe

O **Ethos** é uma plataforma web para acompanhamento e registro da **avaliação atitudinal** no ambiente escolar, concebida sob uma perspectiva estritamente **formativa, diagnóstica e emancipatória**.

### Visão e Escopo de Domínio

1. **Isolamento entre Atitude e Desempenho Acadêmico:** No Ethos, notas numéricas e percentuais de frequência foram **completamente eliminados** do modelo. Entendemos que a conduta do estudante não deve ser mercantilizada por pontos nem confundida com faltas regimentadas em diário, assegurando que o desenvolvimento socioemocional receba atenção própria e qualificada.
2. **Dimensões Formativas:** O sistema avalia cinco dimensões atitudinais essenciais (_Responsabilidade_, _Colaboração_, _Autonomia_, _Participação_ e _Respeito e Convivência_), utilizando três níveis fixos de observação qualitativa:
   - `DESTAQUE` (comportamento exemplar que inspira a turma);
   - `EM_DESENVOLVIMENTO` (atitude em processo de consolidação);
   - `PRECISA_DE_APOIO` (demanda intervenção pedagógica orientada).
3. **Núcleo de Relações Acadêmicas:** Cada registro de avaliação atitudinal conecta o quarteto fundamental **Turma**, **Aluno**, **Professor** e **Categoria**, contextualizado pela **Oferta** da disciplina em um bimestre específico (período letivo de 1 a 4).
4. **Cultura de Devolutiva e Diálogo Protegido:** O estudante participa ativamente por meio de ciclos de autoavaliação e pode anexar um parecer contextual ao registro recebido. O parecer é **somente leitura** por definição (sem réplicas ou chats), servindo como registro de escuta pedagógica sem gerar atritos dialógicos na plataforma.

---

## 2. Integrantes da Equipe

- **Marcos Marques**
- **Natã Teixeira**
- **Flavio Rodrigo**
- **Pedro Gabriel**

---

## 3. Instruções de Execução

### Pré-requisitos

- **Node.js:** `>= 20.x` (desenvolvido e testado na versão LTS `v22.x`)
- **npm:** `>= 10.x`

### Passo a Passo

```bash
# 1. Clone o repositório e entre na pasta do projeto
git clone https://github.com/MarcosMMarques/Avaliacao-Atitudinal-Web.git
cd Avaliacao-Atitudinal-Web

# 2. Instale as dependências
npm install

# 3. Valide a tipagem TypeScript
npm run typecheck

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

Acesse a interface no navegador:

- **Lista de estudantes:** [http://localhost:3000/students](http://localhost:3000/students)
- **Página Inicial:** [http://localhost:3000](http://localhost:3000) (redireciona para a lista)
- **Detalhes de um estudante:** [http://localhost:3000/students/1b4e28ba-2fa1-41d2-883f-09a761bde301](http://localhost:3000/students/1b4e28ba-2fa1-41d2-883f-09a761bde301)

---

## 4. Árvore de Arquivos Produzidos

```text
.
├── docs/
│   ├── requirements/
│   │   ├── Avaliação Atitudinal_ Modelo de Domínio e Interface Mock.pdf # Especificação de requisitos e critérios de aceite
│   │   └── Avaliação Atitudinal_ Componentes, Banco e Visualização.pdf # Componentes, banco de dados e visualização
│   ├── diagrams/
│   │   ├── uml.puml                     # Fonte PlantUML do diagrama de classes
│   │   ├── uml.mmd                      # Fonte Mermaid do diagrama de classes
│   │   ├── uml.svg                       # Exportação vetorial do diagrama de classes
│   │   ├── der.puml                      # Fonte PlantUML do diagrama entidade-relacionamento
│   │   └── der.svg                       # Exportação vetorial do DER
│   └── database/
│       └── der.sql                       # Script DDL PostgreSQL
├── README.md                          # Este documento: visão de domínio, instruções, justificativas de modelagem e limitações
├── package.json                       # Configuração de dependências (Next.js 15, React 19, Tailwind CSS 4, TypeScript) e scripts operacionais
├── package-lock.json                  # Travamento exato das versões de pacotes e subdependências instaladas
├── postcss.config.mjs                 # Integração do Tailwind CSS 4 ao PostCSS
├── tsconfig.json                      # Configuração estrita do TypeScript (strict, noImplicitAny, isolatedModules, alias @/*)
├── tsconfig.tsbuildinfo               # Cache incremental de build do compilador TypeScript
├── public/
│   ├── uml.png                        # Cópia estática do Diagrama de Classes para consumo e renderização web
│   ├── uml.svg                        # Versão SVG estática do Diagrama de Classes
│   └── der.png                        # Cópia estática do Diagrama Entidade-Relacionamento para consumo web
└── src/
    ├── types/
    │   └── domain.ts                  # Artefato 3: Tipos TypeScript do domínio, uniões de literais, type guards e ActionResult<T>
    ├── lib/
    │   ├── data/
    │   │   ├── students.ts            # Artefato 4: Array readonly MOCK_STUDENTS com 15 estudantes fictícios e aderentes à LGPD
    │   │   └── index.ts               # Artefato 5: Funções assíncronas listStudents e getStudent com latência simulada (500-1000ms)
    │   └── utils/
    │       └── cn.ts                  # Combina classes e remove conflitos de utilitários Tailwind
    ├── components/
    │   └── students/
    │       └── student-row.tsx        # Artefato 6: Linha acessível da tabela de estudantes
    └── app/
        ├── layout.tsx                 # Root layout com fontes, metadados e CSS global
        ├── globals.css                # Tailwind CSS 4 e tokens de design do Ethos
        ├── icon.jpg                   # Ícone da aplicação detectado automaticamente pelo Next.js
        ├── page.tsx                   # Redireciona a página inicial para /students
        ├── not-found.tsx              # Página 404 global personalizada
        └── students/
            ├── layout.tsx             # Cabeçalho compartilhado com a logo do Ethos
            ├── loading.tsx             # Estado de carregamento da área de estudantes
            ├── error.tsx               # Limite de erro com opção para tentar novamente
            ├── page.tsx               # Artefato 7: Listagem de estudantes com gestão dos estados de UX
            └── [studentId]/
                ├── layout.tsx         # Layout dos detalhes com link para voltar à lista
                ├── page.tsx           # Detalhes do estudante
                └── not-found.tsx      # Estado para identificador de estudante inexistente
```

---

## 5. Justificativas das Decisões de Modelagem por Artefato

### Artefato 1 — Diagrama de Classes (`public/uml.png`; fontes em `docs/diagrams/`)

O diagrama de classes modela a semântica do domínio puro de forma agnóstica a bancos de dados ou frameworks.

- **Herança em `Usuario`:** As entidades `Aluno` (`Student`), `Professor`, `Coordenador` e `Responsavel` derivam da superclasse `Usuario`, centralizando credenciais (`senha`), e-mail, nome e indicador de conta ativa (`ativo`).
- **`Professor` e `Coordenador` sem atributos adicionais:** Não possuem campos próprios na modelagem de domínio porque seus papéis são puramente relacionais (o professor atua através de suas `Ofertas` e `Avaliações`; o coordenador atua administrando `Categorias` e planos de intervenção). Evitou-se atributos vazios ou artificiais.
- **Remoção de Frequência e Notas:** Por determinação da equipe, o modelo exclui qualquer atributo de média acadêmica ou falta percentual, mantendo o foco exclusivo na evolução atitudinal.
- **Núcleo Acadêmico e Entidade `Oferta`:**
  - `Turma 1 ── 1..* Aluno`: Uma turma congrega um ou mais alunos; cada aluno pertence obrigatoriamente a uma turma ativa.
  - `Turma 1 ── 1..* Oferta`, `Disciplina 1 ── 1..* Oferta` e `Professor 1 ── 1..* Oferta`: Uma turma tem ofertas de disciplinas ministradas por professores. A entidade `Oferta` atua como agregador do encontro pedagógico.
  - O atributo `periodoLetivo` de `Oferta` é um inteiro restrito de 1 a 4, representando os quatro bimestres do ano letivo.
  - O atributo `serie` de `Turma` é restrito à enumeração `A`, `B`, `C` ou `D`.
- **Relações de `AvaliacaoAtitudinal`:**
  - Conecta `Turma (1)`, `Aluno (1)`, `Professor (1)` e `Categoria (1)` para cada avaliação (`0..*`), registrando a observação pontual.
- **`ParecerEstudante` Somente Leitura:** Possui relação `1 ── 0..1` com `AvaliacaoAtitudinal`. O parecer não possui flags como `somenteLeitura` ou `permitirEdicao`, pois por definição de domínio ele é estático e visa apenas o acolhimento da percepção discente, impedindo debates na plataforma.

![Diagrama de Classes do Ethos](./public/uml.png)

---

### Artefato 2 — Diagrama Entidade-Relacionamento (`public/der.png`)

O DER e o arquivo `docs/database/der.sql` formalizam a estrutura relacional no PostgreSQL.

- **Chaves Primárias UUID v4 (`gen_random_uuid()`):** Garante identificadores universais não sequenciais, prevenindo ataques de enumeração em URLs públicas e facilitando futuras sincronizações distribuídas.
- **Auditoria Temporal (`created_at`, `updated_at`):** Todas as tabelas contêm registro de data/hora com fuso horário (`TIMESTAMPTZ`), garantindo rastreabilidade histórica.
- **Mapeamento de Herança via Tabelas Especializadas:** A tabela `usuarios` armazena os dados comuns, enquanto `alunos`, `professores`, `coordenadores` e `responsaveis` mantêm uma chave estrangeira 1:1 única (`usuario_id UUID UNIQUE NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE`).
- **Restrições de Domínio e Integridade:**
  - `CHECK (serie IN ('A', 'B', 'C', 'D'))` na tabela `turmas`.
  - `CHECK (periodo_letivo BETWEEN 1 AND 4)` na tabela `ofertas`.
  - `CHECK (tipo_observacao IN ('DESTAQUE', 'EM_DESENVOLVIMENTO', 'PRECISA_DE_APOIO'))` nas avaliações.
  - Unicidade em `matricula`, `email` institucional e `codigo` de disciplina.
  - Composição com integridade referencial: deleção de uma avaliação remove automaticamente seu parecer associado (`ON DELETE CASCADE`).
- **Indexação Estratégica:** Índices criados para consultas de alta frequência, como `(aluno_id, data_avaliacao)` e `turma_id`.

![Diagrama Entidade-Relacionamento do Ethos](./public/der.png)

---

### Artefato 3 — Tipos de Domínio (`src/types/domain.ts`)

- **Uso Estrito de `type` e Uniões de Literais:** Abandonou-se `enum` do TypeScript em favor de uniões de literais de string (`StudentStatus`, `ClassSeries`, `AttitudeScore`, `AlertLevel`, `AcademicPeriod`), gerando código JavaScript final limpo (zero overhead) e interoperabilidade com JSON.
- **Imutabilidade e Tipagem de Datas:** Todas as propriedades são marcadas com `readonly` para coibir mutações acidentais. Datas trafegam tipadas como `ISODateTimeString`, garantindo formatação ISO 8601 explícita.
- **Contrato `ActionResult<T>`:** Padrão de resultado discriminado por booleano (`ok: true` com `data: T` vs. `ok: false` com `error: string` e `fieldErrors?: Record<string, string[]>`), que servirá de alicerce para as futuras Server Actions sem uso descontrolado de `try/catch`.
- **Ausência de `any` e Type Guards:** O código não possui nenhuma ocorrência de `any`, disponibilizando type guards utilitários (`isStudentStatus`, `isClassSeries`, `isAttitudeScore`) validados sobre `unknown`.

---

### Artefato 4 — Camada Mock de Dados (`src/lib/data/students.ts`)

- **Conjunto Representativo (`MOCK_STUDENTS`):** Contém 15 registros de estudantes com dados verossímeis e variados.
- **Conformidade com a LGPD:** Todos os nomes, matrículas e e-mails (`@exemplo.edu.br`) são fictícios e gerados para teste.
- **Cobertura de Casos de Borda:** Inclui estudantes em todos os status operacionais (`active`, `in_monitoring`, `transferred`, `inactive`) e com diferentes níveis de alerta formativo (`NORMAL`, `ATENCAO`, `PRIORITARIO`), permitindo validar os selos visuais em todas as suas variações.

---

### Artefato 5 — Camada de Consultas e Latência (`src/lib/data/index.ts`)

- **Simulação de Latência (`500ms` a `1000ms`):** A função utilitária `simulateNetworkDelay()` introduz uma espera assíncrona deliberada, permitindo testar e verificar visualmente o comportamento da interface durante o carregamento de dados em rede.
- **Isolamento de Dados via Deep Clone:** As funções `listStudents()` e `getStudent(id)` nunca retornam a referência interna de `MOCK_STUDENTS`. Elas realizam clonagem rasa/profunda a cada chamada (`map(s => ({ ...s }))`), garantindo que alterações no estado de tela não corrompam a fonte simulada.
- **Tratamento de IDs Inexistentes:** A função `getStudent` retorna explicitamente `Promise<Student | null>`, forçando os consumidores a tratarem a ausência do registro.

---

### Artefato 6 — Linha da tabela de estudantes (`src/components/students/student-row.tsx`)

- **Componente de apresentação:** `StudentRow` recebe os dados do estudante por props e não realiza consultas nem mantém estado.
- **Tabela acessível:** A linha usa `<tr>`, cabeçalhos de linha e uma indicação textual do status; nome, matrícula e status ficam alinhados com os cabeçalhos da tabela.
- **Navegação:** O nome do estudante leva à respectiva página de detalhes.

---

### Artefato 7 — Página `StudentsPage` (`src/app/students/page.tsx`)

- **Quatro Estados de UX Claros e Acessíveis:**
  1. **Carregamento:** Indicador visual animado com `role="status"` e `aria-live="polite"`.
  2. **Erro:** Painel de erro descritivo com `role="alert"`, `aria-live="assertive"` e botão para nova tentativa sem recarregar a página.
  3. **Vazio:** Estado amigável para quando o retorno da consulta não tiver registros.
  4. **Sucesso:** Tabela responsiva com nome, matrícula e status, usando `<table>`, `<thead>`, `<tbody>` e linhas `<StudentRow />`.
- **Prevenção de Race Conditions:** O `useEffect` gerencia o ciclo de vida da requisição utilizando a flag booleana `cancelled`, descartando atualizações de estado caso o componente seja desmontado antes do término da Promise.

---

## 6. Decisões de Design da Interface

As decisões visuais são centralizadas em `src/app/globals.css`, nos tokens Tailwind do namespace `@theme inline`. Os componentes usam esses tokens para manter cores, tipografia, espaçamento e formas consistentes.

### Paleta e contraste

- **Laranja Ethos (`#DC9750`):** cor de identidade para detalhes, bordas e ações principais.
- **Laranja escuro (`#8A5524`):** usado em texto de destaque, foco e estado hover das ações.
- **Laranja suave (`#FFF8F1`):** fundo de cabeçalhos e áreas de destaque discretas.
- **Fundo e superfícies:** branco gelo (`#FAFAF9`) para a página e branco (`#FFFFFF`) para cabeçalhos, tabelas e painéis.
- **Texto:** azul-marinho (`#0F172A`) para conteúdo principal e cinza (`#64748B`) para informações secundárias.
- **Status:** verde para ativo, laranja para monitoramento, azul para transferido e cinza para inativo. Cada status também aparece por escrito, para que a cor não seja o único indicador.
- **Contraste das ações:** texto escuro (`#0F172A`) sobre o laranja Ethos (`#DC9750`) tem contraste de aproximadamente **7,30:1**. No hover, o fundo passa ao laranja escuro e o texto branco tem contraste de aproximadamente **6,17:1**.

### Tipografia, espaçamento e formas

- **Fonte:** Arial com Helvetica como alternativa, definida pelo token `font-ethos`.
- **Escala tipográfica:** tokens `text-ethos-3xs` a `text-ethos-title`, cobrindo rótulos pequenos, texto de interface e títulos.
- **Espaçamento:** escala `spacing-ethos-*` usada em margens, preenchimentos e intervalos entre elementos.
- **Bordas:** raios `rounded-ethos-sm`, `rounded-ethos-md`, `rounded-ethos-lg` e `rounded-ethos-pill` distinguem controles, painéis e etiquetas de status.
- **Largura de conteúdo:** a área geral usa até `70rem`; detalhes de estudante, até `47.5rem`. A tabela fica compacta e usa layout fixo em telas pequenas; a partir de `sm`, preserva uma largura mínima de `35rem` dentro de uma área com rolagem horizontal.

### Tema

A interface mantém **um único tema claro**, sem alternância claro/escuro. O escopo atual é uma consulta direta à lista e aos detalhes de estudantes, um controle de tema não acrescentaria uma função necessária a esse fluxo e aumentaria a complexidade visual e de manutenção. A escolha mantém os dados com apresentação consistente e combina com a identidade clara do Ethos. O contraste das ações e dos textos é definido pelos pares de cores acima.

### Responsividade

O layout ajusta margens e espaçamentos em `sm` (**640px**), `md` (**768px**) e `lg` (**1024px**). A tabela reduz fonte e preenchimento e usa colunas fixas em telas pequenas; a partir de `sm`, amplia o espaçamento e permite rolagem horizontal caso necessário. Os detalhes do estudante passam de uma coluna para duas em `sm` e para três em `lg`. As larguras de **375px, 768px e 1280px** são referências para validação visual; esta seção documenta as regras atuais, não registra que essa validação foi executada.
