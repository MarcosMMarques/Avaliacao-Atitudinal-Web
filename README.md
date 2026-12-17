<div align="center"  >
  <h1 align="center" >
    Ethos
  </h1>
  <img src="https://skillicons.dev/icons?i=react" alt=""> &nbsp;
  <img src="https://skillicons.dev/icons?i=ts" alt=""> &nbsp;
  <img src="https://skillicons.dev/icons?i=supabase" alt=""> &nbsp;
  <img src="https://skillicons.dev/icons?i=postgres" alt=""> &nbsp;
  <img src="https://skillicons.dev/icons?i=vercel" alt=""> &nbsp;
  </br>
</div>

## Sobre o projeto

O **Ethos** é uma aplicação web para cadastro, consulta e acompanhamento formativo da avaliação atitudinal de estudantes. O foco é o desenvolvimento socioemocional, sem notas numéricas ou percentuais de frequência.

O modelo conceitual prevê cinco dimensões: Responsabilidade, Colaboração, Autonomia, Participação e Respeito e Convivência, além de três níveis qualitativos: `DESTAQUE`, `EM_DESENVOLVIMENTO` e `PRECISA_DE_APOIO`. A interface implementa o CRUD completo de estudantes.

### Desenvolvedores

| Foto | Nome | Github |
| --- | --- | --- |
| <img src="https://github.com/flaviorss.png" width="60px;"/><br /> | Flávio Santos | https://github.com/flaviorss |
| <img src="https://github.com/natansantoz.png" width="60px;"/><br /> | Natã Teixeira | https://github.com/natansantoz |
| <img src="https://github.com/MarcosMMarques.png" width="60px;"/><br /> | Marcos Marques | https://github.com/MarcosMMarques |
| <img src="https://github.com/pedro-diaspgd.png" width="60px;"/><br /> | Pedro Gabriel | https://github.com/pedro-diaspgd |

## Stack e Requisitos

- Node.js e npm
- Next.js 16, React 19 e TypeScript
- Tailwind CSS 4
- Supabase (PostgreSQL, Supabase CLI. Docker Desktop e clientes SSR)

As versões efetivamente declaradas pelo projeto estão em `package.json` e `package-lock.json`. O projeto foi desenvolvido/verificado com Node.js 22 e usa TypeScript 5.6.0.

## Executar localmente

Clone o repositório e instale as dependências:

```bash
git clone https://github.com/MarcosMMarques/Avaliacao-Atitudinal-Web.git
cd Avaliacao-Atitudinal-Web
npm install
```

Crie `.env.local` a partir do exemplo e substitua os valores de demonstração pelos valores do projeto Supabase:

```bash
cp .env.example .env.local
```

No PowerShell do Windows, use:

```powershell
Copy-Item .env.example .env.local
```

O arquivo deve conter:

```env
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sua-chave-publica
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Inicie o Supabase local, aplique as migrações, carregue os dados de demonstração e execute a aplicação:

```bash
npx supabase start
npx supabase db reset
npm run dev
```

O Studio local costuma ficar disponível em [http://localhost:54323](http://localhost:54323) e a aplicação fica em [http://localhost:3000](http://localhost:3000).

`db reset` recria o banco local, aplica as migrações e executa o seed configurado. Ele apaga os dados locais anteriores. Não confunda esse comando com a aplicação de migrações no projeto remoto.

### Atualizar os tipos do banco

Com a stack local iniciada e o schema atualizado, gere os tipos e valide o TypeScript:

```bash
npm run types
npm run typecheck
```

## Banco de dados

O DER completo do domínio está em `docs/diagrams/der.*` e seu DDL de referência está em `docs/database/der.sql`. Para o recorte do Capítulo 8, a migração versionada em `supabase/migrations/` cria somente `public.students`, as demais entidades do DER completo ainda não fazem parte do schema aplicado nessa etapa.

A tabela `students` contém `id`, `user_id`, `class_group_id`, `name`, `email`, `registration`, `class_name`, `class_series`, `status`, `alert_level`, `active`, `created_at` e `updated_at`.

- UUIDs identificam estudante, usuário e turma; `id` é gerado por `gen_random_uuid()` quando não informado.
- `registration` é única para impedir matrículas duplicadas. `email` também é único.
- Restrições `CHECK` limitam `class_series`, `status` e `alert_level` aos valores previstos pelo domínio.
- `created_at` e `updated_at` guardam timestamps com fuso horário.
- `user_id` e `class_group_id` são UUIDs sem tabelas relacionadas nesta etapa simplificada.
- `pgcrypto` é habilitada explicitamente pela migração.

### Aplicar migrações no Supabase remoto

Autentique e vincule a CLI ao projeto remoto uma vez. A CLI v3 usa a stack local como alvo padrão, por isso o comando remoto é explícito:

```bash
npx supabase login
npx supabase link --project-ref SEU_PROJECT_REF
npx supabase db push --remote
```

O `db push` aplica migrações, mas não executa `supabase/seed.sql` no remoto. Para dados demonstrativos remotos, confira primeiro se a tabela está vazia e execute o seed pelo SQL Editor do projeto Supabase. Evite executar o seed repetidamente, pois os IDs e matrículas são únicos.

## Deploy na Vercel

O deploy deve usar o projeto Supabase **remoto**, não a stack local.

1. Importe na Vercel o repositório GitHub conectado ao projeto.
2. Confirme Next.js como framework e a raiz do repositório como Root Directory.
3. Configure `master` como Production Branch se essa for a branch de produção do repositório conectado.
4. Cadastre `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` e `NEXT_PUBLIC_SITE_URL` nos ambientes Production, Preview e Development.
5. Faça o deploy e acompanhe o build. A Vercel detecta Next.js automaticamente. O comando de build deste projeto é `npm run build`.
6. Teste a lista, os detalhes de um estudante, o retorno à lista, o estado de não encontrado e o tratamento de erro.

**URL pública da aplicação:** https://ethos-gray-six.vercel.app/

## Funcionalidades e arquitetura atual

- `/` redireciona para `/students`.
- `/sign-in` inicia a autenticação com Google por meio do Supabase Auth.
- `/auth/callback` troca o código PKCE por uma sessão armazenada em cookies.
- O proxy renova a sessão e redireciona acessos não autenticados a `/students` para `/sign-in`.
- O layout protegido e as Server Actions validam novamente a sessão no servidor.
- O botão `Sair` encerra a sessão e retorna à tela de login.
- `/students` consulta a tabela no servidor, exibe nome, matrícula e status e mostra estado vazio quando não há registros.
- `/students/new` valida e cadastra um estudante.
- `/students/[studentId]` consulta e apresenta os detalhes do estudante; um ID válido sem correspondência exibe o estado de não encontrado.
- `/students/[studentId]/edit` valida e atualiza um estudante existente.
- A tela de detalhes permite excluir o cadastro após confirmação explícita.
- Os componentes `loading.tsx` e `error.tsx` apresentam estados de carregamento e falha. O erro específico dos detalhes também permite voltar à lista.
- `listStudents`, `getStudent`, `createStudent`, `updateStudent` e `deleteStudent` acessam o Supabase pelo cliente de servidor. As Server Actions revalidam as rotas afetadas após cada mutação.
- `src/lib/data/students.ts` mantém os dados mock originais como referência; a camada ativa de leitura é `src/lib/data/index.ts`.

## Diagramas e modelagem

O diagrama de classes representa o domínio sem depender do banco. O DER completo representa entidades e relacionamentos planejados. Ambos estão disponíveis como fontes PlantUML/Mermaid e imagens exportadas no repositório.

![Diagrama de classes do Ethos](./public/uml.png)

![Diagrama entidade-relacionamento do Ethos](./public/der.png)

Decisões do modelo completo:

- `Usuario` concentra dados comuns; `Aluno`, `Professor`, `Coordenador` e `Responsavel` especializam esse cadastro.
- `Oferta` conecta turma, disciplina e professor em um período letivo.
- `AvaliacaoAtitudinal` registra observações qualitativas por estudante, professor, turma e categoria.
- `ParecerEstudante` é uma devolutiva somente leitura, sem chat ou réplica.
- Notas e frequência percentual foram excluídas para manter o foco atitudinal.

## Interface e acessibilidade

Os tokens visuais ficam em `src/app/globals.css` e o utilitário `cn()` em `src/lib/utils/cn.ts`. A paleta usa laranja Ethos (`#DC9750`), laranja escuro (`#8A5524`), laranja suave (`#FFF8F1`), fundo branco-gelo (`#FAFAF9`), branco (`#FFFFFF`), texto azul-marinho (`#0F172A`) e texto secundário cinza (`#64748B`). Ações e estados também têm rótulos textuais; a cor não é o único indicador.

A interface usa Arial/Helvetica, tokens tipográficos, escalas de espaçamento e raios definidos no CSS. Os breakpoints Tailwind são `sm` (640 px), `md` (768 px) e `lg` (1024 px); 375 px, 768 px e 1280 px são larguras de referência para revisão responsiva.

A interface mantém um único tema claro. Essa escolha é compatível com o escopo atual do produto e o contraste da paleta deve ser preservado.

## Limitações conhecidas

- Os 15 estudantes do seed são fictícios e servem apenas para demonstração.
- A autenticação controla apenas o acesso ao sistema; não existem papéis ou níveis de permissão entre os usuários autenticados.
- A política RLS permite que qualquer usuário autenticado gerencie todos os estudantes.
- O schema aplicado nesta etapa inclui apenas `students`, embora o DER documente o domínio completo.
- Tema alternável ainda não está implementado.

## Estrutura de arquivos

```text
.
├── docs/requirements/Avaliação Atitudinal_ Modelo de Domínio e Interface Mock.pdf # Enunciado do primeiro marco
├── docs/requirements/Avaliação Atitudinal_ Componentes, Banco e Visualização.pdf # Enunciado do Marco 2
├── docs/diagrams/uml.puml              # Fonte PlantUML do diagrama de classes
├── docs/diagrams/uml.mmd               # Fonte Mermaid do diagrama de classes
├── docs/diagrams/uml.svg               # Diagrama de classes exportado em SVG
├── docs/diagrams/der.puml              # Fonte PlantUML do DER
├── docs/diagrams/der.svg               # DER exportado em SVG
├── docs/database/der.sql               # DDL de referência para o DER completo
├── public/uml.png                      # Diagrama de classes em PNG
├── public/uml.svg                      # Diagrama de classes em SVG para a aplicação
├── public/der.png                      # DER em PNG
├── src/app/layout.tsx                  # Layout raiz e metadados
├── src/app/page.tsx                    # Redireciona a raiz para /students
├── src/app/not-found.tsx               # Página 404 global
├── src/app/globals.css                 # Tailwind CSS e tokens visuais
├── src/app/icon.jpg                    # Ícone da aplicação
├── src/app/(public)/sign-in/page.tsx   # Tela pública de autenticação com Google
├── src/app/(protected)/layout.tsx      # Segunda validação da sessão no servidor
├── src/app/(protected)/students/       # CRUD protegido de estudantes
├── src/app/auth/callback/route.ts      # Troca do código PKCE pela sessão
├── src/components/auth/                # Controles de entrada e saída
├── src/components/students/student-row.tsx # Linha acessível da tabela
├── src/components/students/student-form.tsx # Formulário compartilhado de criação/edição
├── src/components/students/delete-student-form.tsx # Exclusão com confirmação
├── src/lib/data/index.ts               # Operações CRUD no Supabase
├── src/lib/validation/student.ts       # Normalização e validação dos formulários
├── src/lib/data/student-mapper.ts      # Mapeia colunas do banco para Student
├── src/lib/data/students.ts            # Mock original mantido como referência
├── src/lib/actions/auth.ts             # Server Actions de autenticação
├── src/lib/auth.ts                     # Validação reutilizável da sessão
├── src/lib/supabase/client.ts          # Cliente Supabase para Client Components
├── src/lib/supabase/server.ts          # Cliente Supabase para o servidor
├── src/lib/supabase/proxy.ts           # Renovação e proteção da sessão
├── src/lib/supabase/env.ts             # Leitura/validação das variáveis públicas
├── src/lib/utils/cn.ts                 # Combinação de classes Tailwind
├── src/types/domain.ts                 # Tipos e regras do domínio
├── src/types/database.types.ts         # Tipos gerados do schema Supabase
├── supabase/config.jsonc               # Configuração local da Supabase CLI
├── supabase/migrations/20261211231624_initial_schema.sql # Migração inicial PostgreSQL
├── supabase/migrations/20261217000000_authenticated_students_access.sql # Acesso autenticado ao CRUD
├── supabase/seed.sql                   # Seed com 15 estudantes fictícios
├── .env.example                        # Nomes de variáveis e valores de exemplo
├── .gitignore                           # Arquivos locais e segredos ignorados pelo Git
├── package.json                        # Dependências e scripts npm
├── package-lock.json                    # Versões travadas das dependências
├── postcss.config.mjs                   # Configuração do Tailwind CSS via PostCSS
├── tsconfig.json                        # Configuração do compilador TypeScript
├── src/proxy.ts                         # Proxy do Next.js 16
└── README.md                           # Documentação do projeto
```
