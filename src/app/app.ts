import { Component, signal } from '@angular/core';
import { LivroLista } from './components/livro-lista/livro-lista';

@Component({
  selector: 'app-root',
  imports: [LivroLista],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('minha-estante');
}
