# Guia do Professor - Aula 2 (Avançado)  

## Objetivo  
Apresentar conceitos avançados de serviços, HttpClient, rotas (listagem e detalhe), consumindo a API JSONPlaceholder para posts, utilizando Observables e async pipe, estados de loading/error e um guard opcional.  

## Contexto  
Nesta aula, o aluno irá aprender a integrar serviços HTTP em sua aplicação Angular, manusear respostas assíncronas e implementar rotas com proteção opcional. A habilidade de consumir APIs externas será essencial para a construção de aplicações dinâmicas.  

## Resultado Esperado  
Os alunos deverão ser capazes de:  
1. Criar serviços para comunicação com APIs externas.  
2. Implementar rotas com listagem e detalhe.  
3. Utilizar HttpClient para fazer requisições e tratar respostas.  
4. Compreender o uso de Observables e como gerenciar loading/error states.  
5. Implementar um guard opcional para rotas.  

## Roteiro Passo a Passo  
1. **Introdução aos Serviços**  
   - Explicar o conceito de serviços no Angular e sua importância.  
   - Comando Angular CLI: `ng generate service nome-do-servico`  
    
2. **Criando o Serviço**  
   - Exemplo de código do serviço:  
   ```typescript  
   import { Injectable } from '@angular/core';  
   import { HttpClient } from '@angular/common/http';  
   import { Observable } from 'rxjs';  

   @Injectable({  
     providedIn: 'root'  
   })  
   export class PostService {  
     private apiUrl = 'https://jsonplaceholder.typicode.com/posts';  

     constructor(private http: HttpClient) { }  

     getPosts(): Observable<Post[]> {  
       return this.http.get<Post[]>(this.apiUrl);  
     }  
   }  
   ```  

3. **Modelos**  
   - Criar um modelo para representar os dados.  
   - Exemplo de código do modelo:  
   ```typescript  
   export interface Post {  
     userId: number;  
     id: number;  
     title: string;  
     body: string;  
   }  
   ```  

4. **Configurando Rotas**  
   - Explicar como configurar rotas.  
   - Exemplo de código para rotas:  
   ```typescript  
   import { NgModule } from '@angular/core';  
   import { RouterModule, Routes } from '@angular/router';  
   import { PostListComponent } from './post-list/post-list.component';  
   import { PostDetailComponent } from './post-detail/post-detail.component';  

   const routes: Routes = [  
     { path: 'posts', component: PostListComponent },  
     { path: 'posts/:id', component: PostDetailComponent }  
   ];  

   @NgModule({  
     imports: [RouterModule.forRoot(routes)],  
     exports: [RouterModule]  
   })  
   export class AppRoutingModule { }  
   ```  

5. **Template de Componentes**  
   - Mostrar como representar os dados no template.  
   - Exemplo de código para componente:  
   ```html  
   <div *ngFor="let post of posts">  
     <h2>{{ post.title }}</h2>  
     <p>{{ post.body }}</p>  
   </div>  
   ```  

6. **Estados de Loading/Error**  
   - Demonstrar como gerenciar estados de loading e tratar erros.  

7. **Implementando o Guard**  
   - Explicar o conceito de guards e como implementar um guard opcional para rotas.  

## Sugestões de Diálogo do Professor  
- Como podemos garantir que o usuário só veja os detalhes de um post se ele estiver devidamente autenticado?  
- Quais são as vantagens de usar Observables em vez de Promises?  

## Perguntas  
- O que aconteceu com as chamadas HTTP no Angular antes do HttpClient?  
- Quais outras situações você vê a necessidade de utilizar um guarda em suas aplicações?  

## Pontos de Atenção  
- Preste atenção na gestão de estados assíncronos e como eles podem afetar a experiência do usuário.  

## Encerramento  
Recapitule os conceitos aprendidos e incentive os alunos a explorar ainda mais as capacidades do Angular em suas aplicações!  
