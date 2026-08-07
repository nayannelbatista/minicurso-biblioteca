import { Component, input, OnInit, output } from '@angular/core';
import { Livro } from '../../models/livro';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-livro-form',
  imports: [ReactiveFormsModule],
  templateUrl: './livro-form.html',
  styleUrl: './livro-form.css',
})
export class LivroForm implements OnInit {
  livro = input<Livro | null>(null);
  salvar = output<Livro>();
  cancelar = output<void>();

  form = new FormGroup({
    titulo: new FormControl('', Validators.required),
    autor: new FormControl('', Validators.required),
    genero: new FormControl('', Validators.required),
    lido: new FormControl(false),
    nota: new FormControl<number | null>(null),
  });

  ngOnInit(): void {
    const livro = this.livro();
    if (livro) {
      this.form.setValue({
        titulo: livro.titulo,
        autor: livro.autor,
        genero: livro.genero,
        lido: livro.lido,
        nota: livro.nota,
      });
    } else {
      this.form.reset({ titulo: '', autor: '', genero: '', lido: false, nota: null });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    const dados = this.form.getRawValue();
    if (!dados.lido) dados.nota = null;
    this.salvar.emit({ ...this.livro(), ...dados } as Livro);
  }
}
