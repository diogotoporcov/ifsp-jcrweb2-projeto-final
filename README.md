> **Nota:** Esse projeto foi desenvolvido no segundo semestre de 2024.

# Projeto Web2 - Site de Jogos

Este projeto utiliza [Node.js](https://nodejs.org/) para a criação de uma aplicação com banco de dados MySQL. Siga as instruções abaixo para preparar o ambiente e executar o projeto.

---

## Pré-requisitos

Antes de começar, certifique-se de que você tenha o(s) seguinte(s) item(s) instalado(s) no seu computador:

1. **Node.js** (versão 18 ou superior)

---

## Passo a Passo de Configuração

### 1. Clone ou baixe o repositório

Baixe o repositório para o seu computador:

### 2. Instale as dependências

Instale as dependências do projeto:

```bash
npm install
```

### 3. Inicie o Sequelize

Inicie o Sequelize para criar a estrutura necessária:

```bash
npx sequelize-cli init
```

### 4. Configure o banco de dados

#### 4.1 Configure o arquivo `config/config.json`

No diretório `config`, abra o arquivo `config.json` e configure as credenciais do seu banco de dados MySQL. Exemplo:

```json
{
  "development": {
    "username": "root",
    "password": "sua-senha",
    "database": "nome_do_banco",
    "host": "127.0.0.1",
    "dialect": "mysql"
  }
}
```

> Substitua `root`, `sua-senha`, `nome_do_banco` e `127.0.0.1` pelas do seu banco de dados.

### 5. Crie o banco de dados e migre automaticamente

Para criar o banco de dados e aplicar as migrações, execute o seguinte comando:

```bash
npm run db-setup
```

### 6. Popule o banco de dados com dados de teste

Para popular o banco de dados com dados de teste, execute:

```bash
npm run db-populate
```

### 7. Execute o servidor

Inicie o servidor local:

```bash
npm start
```

O servidor estará disponível em `http://localhost:80` (ou na porta definida no seu arquivo).

---

## Aviso Importante

Por padrão, a conta de administrador é criada com o seguinte e-mail e senha:

- **E-mail**: `admin@games4all.com`
- **Senha**: `admin123`

Certifique-se de alterar essas credenciais após a primeira execução para garantir a segurança da sua aplicação.

---

## Comandos Úteis

- **Criar o banco de dados e executar migrações:**
  ```bash
  npm run db-setup
  ```

- **Criar seeds (dados de teste):**
  ```bash
  npm run db-populate
  ```

- **Reverter migrações (opcional):**
  ```bash
  npm sequelize-cli db:migrate:undo
  ```

- **Reverter seeds:**
  ```bash
  npx sequelize-cli db:seed:undo:all
  ```

---

## Problemas Comuns
- **Erro ao conectar ao banco de dados**: Verifique suas credenciais no arquivo `config/config.json`.


- **Erro: O arquivo `config.json` não existe**: Caso o arquivo `config.json` não tenha sido criado, você pode usar o comando abaixo para gerar a estrutura inicial de configuração:
  
  ```bash
  npx sequelize-cli init
  ```
