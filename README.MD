api de exemplo para requisição de impostos com node e express

pacotes instalados de inicio
express 
ioredis 
typescript 
ts-node-dev 
@types/node 
@types/express
axios
dotenv

versão do node v22.16.0

tsconfig retirado do repositório da microsoft: ts config bases
https://github.com/tsconfig/bases

Feito com middleware de erro para capturar os erros e usar apenas uma lógica para concentrar os retornos de erros. Mas tem que implementar o Next nos controllers e métodos para funcionar.

Feito também com um util de errors para poder encapsular a lógica de lançamento de erros e deixar o codigo do service mais limpo