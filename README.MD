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

# 1. Modifique seu schema.prisma (adicionando name com default)
# 2. Crie a migration SEM aplicar
npx prisma migrate dev --create-only --name add-name-with-default

# Isso cria o arquivo de migration mas NÃO aplica
# Você pode commitar essa migration e aplicar depois

# Aplicar a migration
npx prisma migrate dev