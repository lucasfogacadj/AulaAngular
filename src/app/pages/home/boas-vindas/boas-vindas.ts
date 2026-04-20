import { Component } from '@angular/core';

@Component({
  selector: 'app-boas-vindas',
  imports: [],
  templateUrl: './boas-vindas.html',
  styleUrl: './boas-vindas.scss',
})
export class BoasVindas {
  titulo = 'Boas-vindas';
  mensagem =
    'Este componente foi criado dentro da pasta Home para praticar a criacao de componentes no Angular.';
  orientacao =
    'Depois da criacao, ele foi importado no App para aparecer junto com o componente Home.';
}
