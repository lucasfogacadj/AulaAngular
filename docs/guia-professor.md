# Guia do Professor

Este roteiro foi pensado para conduzir o aluno, passo a passo, na realizacao do exercicio proposto em sala com Angular.

## Objetivo da aula

Ao final da atividade, o aluno devera:

- entender como criar um componente com Angular CLI
- organizar o novo componente dentro da pasta `Home`
- importar e exibir o componente no `App`
- testar se a aplicacao continua funcionando
- publicar o projeto em um repositorio no GitHub

## Contexto do exercicio

O projeto ja possui o componente `Home`, criado em sala. Agora vamos adicionar um novo componente chamado `BoasVindas`, dentro da estrutura de `Home`, e depois exibi-lo no componente principal da aplicacao.

## Resultado esperado

Ao abrir a aplicacao no navegador, o aluno deve visualizar:

- o componente `Home`
- o componente `BoasVindas`
- ambos renderizados dentro do `App`

## Roteiro sugerido para a explicacao

### 1. Relembrar a estrutura do projeto

Antes de digitar qualquer comando, mostre ao aluno a organizacao atual:

```text
src/
  app/
    pages/
      home/
```

Explique que o Angular permite dividir a tela em componentes menores, reaproveitaveis e organizados por responsabilidade.

Fala sugerida do professor:

"Nosso projeto ja tem um componente chamado Home. Agora vamos criar outro componente, dentro dessa mesma area, para praticar organizacao e composicao de componentes."

### 2. Gerar o componente com Angular CLI

No terminal, execute:

```bash
ng generate component pages/home/boas-vindas
```

Explique que esse comando cria automaticamente:

- o arquivo TypeScript do componente
- o HTML
- o SCSS
- o arquivo de teste

Fala sugerida do professor:

"Quando usamos o `ng generate component`, o Angular monta para nos a estrutura basica do componente. Isso economiza tempo e mantem o projeto padronizado."

### 3. Mostrar os arquivos criados

Depois da geracao, destaque a nova pasta:

```text
src/app/pages/home/boas-vindas/
```

Mostre os arquivos:

- `boas-vindas.ts`
- `boas-vindas.html`
- `boas-vindas.scss`
- `boas-vindas.spec.ts`

Explique rapidamente a funcao de cada um.

### 4. Editar o componente `BoasVindas`

No arquivo `boas-vindas.ts`, oriente o aluno a criar propriedades simples para exibir informacoes na tela.

Exemplo:

```ts
export class BoasVindas {
  titulo = 'Boas-vindas';
  mensagem =
    'Este componente foi criado dentro da pasta Home para praticar a criacao de componentes no Angular.';
  orientacao =
    'Depois da criacao, ele foi importado no App para aparecer junto com o componente Home.';
}
```

Explique que essas propriedades serao exibidas no HTML usando interpolacao com `{{ }}`.

### 5. Editar o HTML do componente

No arquivo `boas-vindas.html`, mostre como ligar a classe TypeScript ao template:

```html
<section class="boas-vindas">
  <h2>{{ titulo }}</h2>
  <p>{{ mensagem }}</p>
  <p>{{ orientacao }}</p>
</section>
```

Fala sugerida do professor:

"Aqui o Angular le os dados da classe e os renderiza no HTML. Essa ligacao entre TypeScript e template e uma das ideias centrais do framework."

### 6. Aplicar um estilo simples

No arquivo `boas-vindas.scss`, proponha um estilo visual basico:

```scss
.boas-vindas {
  padding: 16px;
  border: 1px solid #d9e2f1;
  border-radius: 12px;
  background: #fffdf5;
}
```

Explique que o estilo do componente ajuda o aluno a perceber visualmente onde ele comeca e termina na interface.

### 7. Importar o componente no `App`

Agora mostre ao aluno que criar o componente nao basta. Tambem precisamos usa-lo.

No arquivo `src/app/app.ts`, importe `BoasVindas`:

```ts
import { BoasVindas } from './pages/home/boas-vindas/boas-vindas';
```

Depois, adicione o componente no array `imports`:

```ts
imports: [Home, BoasVindas],
```

Explique que, como estamos usando componentes standalone, o proprio componente pode ser importado diretamente no `App`.

### 8. Exibir o componente no template principal

No arquivo `src/app/app.html`, adicione a tag:

```html
<app-boas-vindas></app-boas-vindas>
```

Um exemplo de organizacao:

```html
<section class="conteudo">
  <app-home></app-home>
  <app-boas-vindas></app-boas-vindas>
</section>
```

Fala sugerida do professor:

"O selector definido no componente vira uma nova tag HTML personalizada dentro da nossa aplicacao."

### 9. Rodar a aplicacao

Para validar o resultado:

```bash
npm start
```

Abra no navegador:

```text
http://localhost:4200/
```

Peça para o aluno verificar se os dois componentes aparecem na tela.

### 10. Executar os testes

Mostre que o projeto tambem pode ser validado com testes:

```bash
ng test --watch=false
```

Se preferir usar os scripts do projeto:

```bash
npm test
```

Explique que os arquivos `*.spec.ts` servem para garantir que os componentes continuam funcionando conforme esperado.

### 11. Publicar no GitHub

Depois de concluir a atividade, oriente o aluno a enviar o projeto para o repositorio.

Comandos sugeridos:

```bash
git add .
git commit -m "Adiciona componente BoasVindas"
git push
```

Caso o repositorio ainda nao exista, o professor pode orientar a criacao no GitHub e depois a conexao com o projeto local.

## Perguntas que o professor pode fazer durante a aula

- Qual e a funcao do comando `ng generate component`?
- Onde o Angular colocou os arquivos do novo componente?
- Qual e a diferenca entre o arquivo `.ts` e o `.html`?
- Por que precisamos importar o componente no `App`?
- O que acontece quando usamos a tag `<app-boas-vindas>`?

## Pontos de atencao

- conferir se o componente foi criado dentro de `src/app/pages/home/`
- verificar se o caminho do import esta correto
- confirmar se o selector usado no HTML e `app-boas-vindas`
- lembrar o aluno de salvar os arquivos antes de testar
- revisar com a turma a diferenca entre criar um componente e renderizar esse componente

## Encerramento sugerido

Ao final, retome a ideia principal:

"Hoje nos praticamos a criacao de componentes no Angular, organizamos esse componente dentro da estrutura do projeto, importamos no `App` e exibimos na interface. Esse processo sera a base para construir telas maiores nas proximas aulas."
