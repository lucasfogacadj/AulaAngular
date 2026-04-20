# AulaAngular

Projeto desenvolvido com Angular 21 para a disciplina de Aplicacoes Front-End. A aplicacao usa componentes standalone, estilos em SCSS e suporte a Server-Side Rendering (SSR).

## Objetivo

Este repositorio serve como base para estudos e exercicios da disciplina, permitindo evoluir uma aplicacao Angular moderna com organizacao simples e comandos prontos para desenvolvimento, build e testes.

## Tecnologias

- Angular 21
- TypeScript
- SCSS
- Vitest
- Express para SSR

## Como executar

### Pre-requisitos

- Node.js instalado
- npm instalado

### Instalar dependencias

```bash
npm install
```

### Rodar em desenvolvimento

```bash
npm start
```

Aplicacao disponivel em `http://localhost:4200/`.

## Scripts disponiveis

- `npm start`: inicia o servidor de desenvolvimento com recarga automatica
- `npm run build`: gera a build da aplicacao
- `npm run watch`: recompila o projeto automaticamente em modo de desenvolvimento
- `npm test`: executa os testes unitarios
- `npm run serve:ssr:AulaAngular`: sobe a versao SSR gerada em `dist/`

## Estrutura principal

```text
src/
  app/
    pages/
      home/
  styles.scss
public/
```

## Build para producao

```bash
npm run build
```

Os arquivos gerados ficam na pasta `dist/`.

## Testes

```bash
npm test
```

## Observacoes

- O projeto utiliza `standalone components`.
- O suporte a SSR esta configurado no Angular e no servidor Express.
- O arquivo `angular.json` concentra as configuracoes de build e serve.
