export interface Livro {
  id?: number;
  titulo: string;
  autor: string;
  genero: string;
  lido: boolean;
  nota: number | null;
}
