# 🚀 Smart Lead Triage API (Gemini Edition)

Uma API de alta performance desenvolvida com **NestJS** que utiliza a **Google Gemini AI** para automação de triagem e inteligência de leads. Este projeto soluciona o gargalo de qualificação manual em CRMs, transformando mensagens brutas em dados acionáveis instantaneamente.

## 🛠️ Stack Tecnológica

- **Framework:** NestJS (Node.js) & TypeScript

- **IA:** Google Gemini API (Integração Nativa)
- **ORM:** Prisma
- **Banco de Dados:** SQLite
- **Arquitetura:** Injeção de Dependência e Clean Architecture

## 📋 Funcionalidades Atuais

- **Ingestão de Dados:** Endpoint preparado para receber leads de formulários, landing pages ou anúncios.
- **Enriquecimento via Gemini:** \* **Classificação de Intenção:** Identifica se o lead busca orçamento, suporte ou parceria.
- **Análise de Urgência:** Score numérico para priorização de vendas.
- **Draft de Resposta:** Geração automática de primeiro contato empático.

- **Persistência em Duas Etapas:** O sistema garante o salvamento do lead no banco antes de consultar a IA, prevenindo a perda de contatos preciosos em caso de instabilidade externa.

## 🏗️ Arquitetura de Dados

O projeto utiliza um fluxo síncrono otimizado para validação de conceito (PoC):

1. **Request:** O `LeadsController` valida o DTO de entrada.
2. **Persistência:** O `LeadsService` cria o registro com status `processando`.
3. **Inteligência:** O `AiService` processa o prompt e retorna um JSON estruturado.
4. **Finalização:** O banco é atualizado com o score e o rascunho, alterando o status para `concluído`.

## 🚀 Como Executar

1. **Clone o repositório:**

```bash
git clone https://github.com/Campos1911/smart-lead-triage-backend.git
cd smart-lead-triage-backend
```

2. **Configure as variáveis (.env):**

```env
DATABASE_URL="file:./dev.db"
GEMINI_API_KEY="sua_chave_do_google_ai_studio"

```

3. **Migrate & Start:**

```bash
npx prisma migrate dev
npm run start:dev

```

---

<b>Desenvolvido por [Anthoni Campos](https://www.linkedin.com/in/anthonicampos)</b> - Engenheiro em formação e Desenvolvedor Backend.

---

## 📄 Licença

Distribuído sob a licença [MIT](LICENSE).
