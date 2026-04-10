export interface Ingrediente {
  id?: number;
  nome: string;
}

export interface Receita {
  id?: number;
  nome: string;
  tempoPreparo: number;
  custoAproximado: number;
  ingredientes?: Ingrediente[];
}