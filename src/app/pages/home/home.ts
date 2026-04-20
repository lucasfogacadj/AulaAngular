import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  titulo = 'Home';
  descricao = 'Minha primeira pagina Angular da disciplina de Aplicações FrontEnd';
}
