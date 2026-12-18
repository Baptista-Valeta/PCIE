# PCIE — Plataforma de Comunicação e Informação Escolar (API REST)

API REST desenvolvida em **Node.js** para a **Plataforma de Comunicação e Informação Escolar (PCIE)** do **Colégio Baptista da Paz** (Prova de Aptidão Profissional — PAP).

O sistema centraliza e agiliza a comunicação académica e administrativa entre a direção, professores e encarregados de educação.

---

## Tecnologias Utilizadas

#### Backend - API
* **Ambiente de Execução:** Node.js (CommonJS)
* **Framework Web:** Express (`^5.3.0`)
* **ORM:** Sequelize (`^6.37.8`) & Sequelize CLI (`^6.6.5`)
* **Base de Dados:** MySQL (`mysql2 ^3.24.6`)
* **Segurança & Configuração:** CORS (`^2.8.6`) e Dotenv (`^18.0.10`)
* **Desenvolvimento:** Nodemon (`^3.1.14`)

---

## Pré-requisitos

Antes de iniciar o projeto localmente, garante que tens instalado na tua máquina:
* [Node.js](https://nodejs.org) (versão 18 ou superior recomendada)
* [MySQL Server](https://mysql.com) (ou XAMPP / Laragon / Docker)
* [Git](https://git-scm.com)

---

## Instalação e Configuração

1. **Clona o repositório e acede à pasta do back-end:**
   ```bash
   git clone <url-do-repositorio-remoto>
   cd backend
   ```

2. **Instala as dependências:**
   ```bash
   npm install
   ```

3. **Configura as variáveis de ambiente:**
   Cria um ficheiro `.env` na raiz da pasta `backend` (com base no `.env.example`, se existir) e preenche os dados de ligação ao MySQL:
   ```env
   PORT=50500
   DB_PORT=porta_do_banco
   DB_HOST=0.0.0.0
   DB_NAME=banco_de_dados
   DB_USER=seu_usuário
   DB_PASSWORD=sua_senha
   DB_DIALECT=mysql
   NODE_ENV=development
   CLIENT_URL=localhost:8000

   ```

4. **Cria a base de dados e executa as Migrations:**
   Garante que a base de dados `pcie` está criada no MySQL (`utf8mb4_unicode_ci`) e corre:
   ```bash
   npm run migrate
   ```

---


### Execução do Servidor

| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Inicia o servidor em modo de desenvolvimento com reinício automático (`nodemon src/server.js`). |
| `npm start` | Inicia o servidor em modo de produção (`node src/server.js`). |

### Gestão da Base de Dados (Migrations)

| Comando | Descrição |
| :--- | :--- |
| `npm run migrate` | Executa todas as migrations pendentes na base de dados. |
| `npm run migrate:status` | Mostra o estado atual das migrations (executadas e pendentes). |
| `npm run migrate:undo` | Reverte a última migration executada. |
| `npm run migrate:generate -- <nome>` | Cria um novo ficheiro de migration. |

### Dados Iniciais (Seeds)

| Comando | Descrição |
| :--- | :--- |
| `npm run seed:generate -- <nome>` | Cria um novo ficheiro de seed para popular tabelas. |
| `npm run seed:insert` | Executa todos os seeds e insere os dados iniciais na base de dados. |
| `npm run seed:undo` | Reverte todos os seeds inseridos. |

---

## Estrutura de Pastas (Resumo)

```text
backend/
|__config/
|   |__database.js -> Conexão com o banco de dados usado pelo sequelize-cli
|
|__src/
|   |__config/
|   |   |__database.js -> Conexão usada pela aplicação express
|
|   |__controllers/
|   |__middlewares/
|   |__models/
|   |__repositories/
|   |__routes/
|   |__services/
|   |__validatores/
|   |__app.js/
|   |__server.js/
|
|__database/
|   |__migrations/
|   |__seeders/
|
|__.sequelizerc
|__.env
|__.env.local
|__package.json
```

---


* Projeto desenvolvido no âmbito da **Prova de Aptidão Profissional (PAP)** — Colégio Baptista da Paz.
