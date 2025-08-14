# Outsera Movies App

## Descrição

Este projeto é uma aplicação Angular que consome uma API de filmes para exibir informações como vencedores de prêmios, estúdios com mais vitórias e intervalos de vitórias de produtores. A aplicação é responsiva e inclui funcionalidades como filtros e paginação.

Versão node utilizada: v20.19.4

## Estrutura do Projeto

```
app/
├── src/
│   ├── app/                # Configurações principais da aplicação
│   ├── pages/              # Páginas principais (Dashboard, Movies)
│   ├── shared/             # Componentes e serviços compartilhados
```

## Funcionalidades

- Listagem de filmes com filtros por ano e status de vencedor.
- Exibição de estúdios com mais vitórias.
- Intervalos máximos e mínimos de vitórias de produtores.
- Responsividade para diferentes tamanhos de tela.

## Scripts Disponíveis

- `npm start`: Inicia o servidor de desenvolvimento.
- `npm run build`: Gera a build de produção.
- `npm test`: Executa os testes unitários com Jest.

## Configuração e Execução

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor de desenvolvimento:
   ```bash
   npm start
   ```
3. Acesse a aplicação em `http://localhost:4200`.

## Testes

Os testes unitários estão configurados com Jest. Para executá-los, use:

```bash
npm test
```
