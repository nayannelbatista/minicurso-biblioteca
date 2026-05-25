import { Component, inject, signal } from '@angular/core';
import { Livro } from '../../models/livro';
import { LivroService } from '../../services/livro-service';
import { LivroCard } from '../livro-card/livro-card';
import { LivroForm } from '../livro-form/livro-form';

@Component({
  selector: 'app-livro-lista',
  imports: [LivroCard, LivroForm],
  templateUrl: './livro-lista.html',
  styleUrl: './livro-lista.css',
})
export class LivroLista {
  private livroService = inject(LivroService);

  livros = signal<Livro[]>([]);
  mostrarFormulario = signal(false);
  livroEmEdicao = signal<Livro | null>(null);

  totalLidos = signal(0);
  totalNaoLidos = signal(0);

  ngOnInit(): void {
    this.carregarLivros();
  }

  carregarLivros(): void {
    this.livroService.getLivros().subscribe({
      next: (dados) => {
        this.livros.set(dados);
        this.totalLidos.set(dados.filter(l => l.lido).length);
        this.totalNaoLidos.set(dados.filter(l => !l.lido).length);
      }
    });
  }

  abrirFormulario(): void {
    this.livroEmEdicao.set(null);
    this.mostrarFormulario.set(true);
  }

  editarLivro(livro: Livro): void {
    this.livroEmEdicao.set({ ...livro });
    this.mostrarFormulario.set(true);
  }

  fecharFormulario(): void {
    this.mostrarFormulario.set(false);
    this.livroEmEdicao.set(null);
  }

  salvarLivro(livro: Livro): void {
    if (livro.id) {
      this.livroService.atualizarLivro(livro.id, livro).subscribe({
        next: () => { this.carregarLivros(); this.fecharFormulario(); }
      });
    } else {
      this.livroService.criarLivro(livro).subscribe({
        next: () => { this.carregarLivros(); this.fecharFormulario(); }
      });
    }
  }

  deletarLivro(id: number): void {
    if (confirm('Remover este livro da biblioteca?')) {
      this.livroService.deletarLivro(id).subscribe({
        next: () => this.carregarLivros()
      });
    }
  }
}
