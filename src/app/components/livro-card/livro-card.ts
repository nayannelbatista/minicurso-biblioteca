import { Component, input, output } from '@angular/core';
import { Livro } from '../../models/livro';

@Component({
  selector: 'app-livro-card',
  templateUrl: './livro-card.html',
  styleUrl: './livro-card.css'
})
export class LivroCard {

  livro = input.required<Livro>();
  editar = output<Livro>();
  deletar = output<number>();

  gerarEstrelas(nota: number | null): string {
    if (!nota) return '☆☆☆☆☆';
    return '★'.repeat(nota) + '☆'.repeat(5 - nota);
  }
}
