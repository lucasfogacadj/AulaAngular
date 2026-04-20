import { Component } from '@angular/core';
import { BoasVindas } from './pages/home/boas-vindas/boas-vindas';
import { Home } from './pages/home/home';

@Component({
  selector: 'app-root',
  imports: [Home, BoasVindas],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
