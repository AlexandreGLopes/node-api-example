api de exemplo para requisição de impostos com node e express

pacotes instalados de inicio
express 
ioredis 
@prisma/client
typescript 
ts-node-dev 
@types/node 
@types/express
prisma

versão do node v22.16.0

tsconfig retirado do repositório da microsoft: ts config bases
https://github.com/tsconfig/bases

Feito com middleware de erro para capturar os erros e usar apenas uma lógica para concentrar os retornos de erros. Mas tem que implementar o Next nos controllers e métodos para funcionar.

Feito com AsyncLocalStorage para poder ser usado de forma parecida com um unit of work de outras plataformas. Com isso pudemos criar um TransactionContext que usamos para iniciar transactions nos services e depois podemos recuperá-las nos repositories e dar rollback no caso de algum erro no processo.
Foi feito assim porque geralmente a transaction iniciada no service temos que fazer as chamadas para pesistencia no prisma direto no service, o que deixa muito verboso. No nosso formato nós reutilizamos os metodos do repósitory.

Feito também com um util de errors para poder encapsular a lógica de lançamento de erros e deixar o codigo do service mais limpo

na pasta raiz para gerar o .env e o schema.prisma:
npx prisma init

criar migration inicial:
npx prisma migrate dev --name init

usar o prisma studio para ver dados do banco:
npx prisma studio

Para criar outra migration adicionar o codigo abaixo no schem,a.prisma:
model Tax {
  id    Int     @id @default(autoincrement())
  value Float
}
depois rodar o comando abaixo para criar e ja commitar a migration
npx prisma migrate dev --name 'nome da migration'

1. Modifique seu schema.prisma (adicionando name com default)
2. Crie a migration SEM aplicar
npx prisma migrate dev --create-only --name add-name-with-default

Isso cria o arquivo de migration mas NÃO aplica
Você pode commitar essa migration e aplicar depois

Aplicar a migration
npx prisma migrate dev

Deploy

Atualizar sistema
sudo apt update && sudo apt upgrade -y

Instalar NVM
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.5/install.sh | bash

Recarregar o terminal
source ~/.bashrc

Instalar Node.js 22.16.0
nvm install 22.16.0

Usar essa versão
nvm use 22.16.0

Instalar PM2 para gerenciamento do processo
sudo npm install -g pm2

Instalar dependências
npm install

Criar arquivo .env no servidor
nano .env

Ou copiar do local ou configurar manualmente
cp .env.example .env

Mudar variaveis usando nano
nano .env

Build do TypeScript
npm run build

Crie um arquivo de configuração do PM2
nano ecosystem.config.js

Colocar o conteudo abaixo no arquivo
module.exports = {
  apps: [{
    name: 'tax-middleware-api',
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

Instalar Nginx
sudo apt install nginx -y

Configurar site
sudo nano /etc/nginx/sites-available/tax-api

Colocar o conteudo abaixo no arquivo. Tomar cuidado com o host e a porta para que sejam os mesmos da api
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

Ativar site
sudo ln -s /etc/nginx/sites-available/tax-api /etc/nginx/sites-enabled/

Remover default se existir
sudo rm /etc/nginx/sites-enabled/default

Testar e reiniciar
sudo nginx -t
sudo systemctl restart nginx

Iniciar com PM2 corrigido
pm2 start ecosystem.config.js

Configurar Nginx (se usar Opção A)
sudo systemctl restart nginx

Ver status
pm2 status

Ver logs
pm2 logs tax-middleware-api --lines 10