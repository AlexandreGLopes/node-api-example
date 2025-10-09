
# Tax API

### Descrição

O presente projeto é uma API Rest em Node.js e Express desenvolvida para ser um CRUD básico de impostos e trabalhar em conjunto com um cache em REDIS.  
As dependências do projeto são: express, ioredis, typescript, ts-node-dev, @types/node, @types/express, axios, dotenv, @types/swagger-ui-express, express-async-errors, zod, @asteasolutions/zod-to-openapi, @prisma/client, prisma, ts-node-dev.  
Versão do Node.js: v22.16.0.  

### Padrões

**tsconfig**: O arquivo tsconfig foi retirado do repositório da microsoft: [ts config bases](https://github.com/tsconfig/bases).  
**Early Notification com Zod para validações**: Feito com middleware de erro para capturar os erros e usar apenas uma lógica para concentrar os retornos de erros. Mas tem que implementar o Next nos controllers e métodos para funcionar.  
Feito também com um util de errors para poder encapsular a lógica de lançamento de erros e deixar o codigo do service mais limpo.  
Fazemos também validações iniciais com o Zod já nos controllers para validar os campos e corpo das requisições.  
**Controle de Transactions com AsyncLocalStorage (Unit Of Work Like)**: Feito com AsyncLocalStorage para poder ser usado de forma parecida com um unit of work de outras plataformas. Com isso pudemos criar um TransactionContext que usamos para iniciar transactions nos services e depois podemos recuperá-las nos repositories e dar rollback no caso de algum erro no processo.  
Foi feito assim porque geralmente a transaction iniciada no service temos que fazer as chamadas para pesistencia no prisma direto no service, o que deixa muito verboso. No nosso formato nós reutilizamos os metodos do repository.  
**REDIS Dockerizado**: Há um docker compose dentro da pasta `docker/redis` para rodar um REDIS em ambiente de desenvolvimento.  
**Postgres Dockerizado**: Há um docker compose dentro da pasta `docker/postgres-solo-db` para rodar uma instância do Posgres em ambiente de desenvolvimento.  
**Dotenv para adicionar as secrets**: Usamos dotenv para fazer a leitura de um arquivo `.env` e adicionar as secrets na api.

### Ambiente de Desenvolvimento

1) Instalação do Node.js pela via de sua preferência. Recomendamos o uso do NVM para gerenciar mais facilmente diversas versões do Node.js.  
2) Instalar os pacotes com o comando:  
  ```shell
  npm install
  ```
3) Configurar e rodar o banco de dados em Postgres. É possível utilizar o docker compose que está dentro do projeto para isso.  
4) Configurar e rodar o REDIS no qual os dados serão salvos. É possível utilizar o docker compose que está dentro do projeto para isso.  
5) Criar o arquivo `.env` para configurar as secrets do projeto.  
6) Buildar e rodar (sem debug):
  ```shell
  npm run build
  npm start
  ```
  Ou para rodar com debugger deixamos um arquivo de `launch.json` preparado para rodar no VS Code.  

### Deploy (Testes, Staging ou Produção)

Atualizar sistema onde vai ocorrer o deploy:  
  ```shell
  sudo apt update && sudo apt upgrade -y
  ```

Instalar NVM:  
  ```shell
  curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.5/install.sh | bash
  ```

Recarregar o terminal:  
  ```shell
  source ~/.bashrc
  ```

Instalar Node.js 22.16.0:  
  ```shell
  nvm install 22.16.0
  ```

Usar essa versão:  
  ```shell
  nvm use 22.16.0
  ```

Instalar PM2 para gerenciamento do processo:  
  ```shell
  sudo npm install -g pm2
  ```

Instalar dependências:  
  ```shell
  npm install
  ```

Criar arquivo .env no servidor:  
  ```shell
  nano .env
  ```

Ou copiar do local ou configurar manualmente:  
  ```shell
  cp .env.example .env
  ```

Mudar variaveis usando nano:  
  ```shell
  nano .env
  ```

Build do TypeScript:  
  ```shell
  npm run build
  ```

Crie um arquivo de configuração do PM2:  
  ```shell
  nano ecosystem.config.js
  ```

Colocar o conteudo abaixo no arquivo:  
  ```
  module.exports = {
    apps: [{
      name: 'jce-tax-middleware-api',
      script: 'dist/server.js',
      instances: 1,
      exec_mode: 'fork',
      // NÃO usar env_file ou env aqui - deixa o dotenv do código fazer o trabalho
      node_args: '-r dotenv/config', // Carrega dotenv antes do app
      error_file: './logs/err.log',
      out_file: './logs/out.log',
      log_file: './logs/combined.log',
      time: true,
      max_memory_restart: '500M'
    }]
  };
  ```

Instalar Nginx:  
  ```shell
  sudo apt install nginx -y
  ```

Configurar site:  
  ```shell
  sudo nano /etc/nginx/sites-available/tax-api
  ```

Colocar o conteudo abaixo no arquivo. Tomar cuidado com o host e a porta para que sejam os mesmos da api:
  ```
  server {
      listen 80;
      server_name _;

      location / {
          proxy_pass http://localhost:3333;  # Agora apontando para 3333
          proxy_http_version 1.1;
          proxy_set_header Upgrade $http_upgrade;
          proxy_set_header Connection 'upgrade';
          proxy_set_header Host $host;
          proxy_set_header X-Real-IP $remote_addr;
          proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
          proxy_set_header X-Forwarded-Proto $scheme;
          proxy_cache_bypass $http_upgrade;

          # Timeouts
          proxy_connect_timeout 60s;
          proxy_send_timeout 60s;
          proxy_read_timeout 60s;
      }
  }
  ```

Ativar site:  
  ```shell
  sudo ln -s /etc/nginx/sites-available/tax-api /etc/nginx/sites-enabled/
  ```

Remover default se existir:  
  ```shell
  sudo rm /etc/nginx/sites-enabled/default
  ```

Testar e reiniciar:  
  ```shell
  sudo nginx -t
  sudo systemctl restart nginx
  ```

Iniciar com PM2 corrigido:  
  ```shell
  pm2 start ecosystem.config.js
  ```

Configurar Nginx:  
  ```shell
  sudo systemctl restart nginx
  ```

Ver status:  
  ```shell
  pm2 status
  ```

Ver logs:  
  ```shell
  pm2 logs jce-tax-middleware-api --lines 10
  ```

### Prisma e Migrations

Abaixo vem um pequeno tutorial de utilização do Prisma para criação de schemas e migrations.  

Na pasta raiz para gerar o `.env` automaticamente e a pasta `prisma` com o arquivo `schema.prisma` dentro:  
  ```shell
  npx prisma init
  ```

Criar migration inicial:  
  ```shell
  npx prisma migrate dev --name init
  ```

Usar o prisma studio para ver dados do banco:  
  ```shell
  npx prisma studio
  ```

Para criar outra migration adicionando uma nova tabela e model (schema) adicionar o codigo abaixo no `schema.prisma`:  
  ```
  model Tax {
    id    Int     @id @default(autoincrement())
    value Float
    isActive Boolean @default(true)
  }
  ```

Depois, rodar o comando abaixo para criar e já commitar a migration:  
  ```shell
  npx prisma migrate dev --name 'nome_da_migration'
  ```

Para modificar um model do seu schema.prisma basta editar o model previamente adicionado.
Abaixo, por exemplo, adicionamos a coluna de name:  
  ```
  model Tax {
    id    Int     @id @default(autoincrement())
    name  String  @default("") @db.VarChar(100)
    value Float
    isActive Boolean @default(true)
  }
  ```
Após isso é necessário rodar uma nova migration.  

É possível criar uma migration SEM commitar ela automaticamente:
  ```shell
  npx prisma migrate dev --create-only --name add-name-with-default
  ```

Isso cria o arquivo de migration mas NÃO aplica ela no banco.  
Você pode commitar essa migration e aplicar depois com o comando:  
  ```shell
  npx prisma migrate dev
  ```