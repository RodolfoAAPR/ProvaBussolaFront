import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReceitaService } from '../../services/receita.service';
import { IngredienteService } from '../../services/ingrediente.service';
import { Receita, Ingrediente } from '../../models/models';

@Component({
  selector: 'app-receita',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './receita.component.html'
})
export class ReceitaComponent implements OnInit {

  receitas: Receita[] = [];
  todosIngredientes: Ingrediente[] = [];

  form: Receita = { nome: '', tempoPreparo: 0, custoAproximado: 0 };
  editando = false;
  idEditando?: number;

  modalAberto = false;
  receitaSelecionada?: Receita;
  ingredienteSelecionadoId: number | null = null;

  constructor(
    private receitaService: ReceitaService,
    private ingredienteService: IngredienteService
  ) {}

  ngOnInit(): void {
    this.carregar();
    this.carregarIngredientes();
  }

  carregar(): void {
    this.receitaService.getAll().subscribe({
      next: (data) => this.receitas = data,
      error: (err) => console.error('Erro ao carregar receitas', err)
    });
  }

  carregarIngredientes(): void {
    this.ingredienteService.getAll().subscribe({
      next: (data) => this.todosIngredientes = data
    });
  }

  salvar(): void {
    if (!this.form.nome.trim()) return;

    if (this.editando && this.idEditando) {
      this.receitaService.update(this.idEditando, this.form).subscribe({
        next: () => { this.carregar(); this.cancelar(); }
      });
    } else {
      this.receitaService.create(this.form).subscribe({
        next: () => { this.carregar(); this.cancelar(); }
      });
    }
  }

  editar(receita: Receita): void {
    this.form = { ...receita };
    this.idEditando = receita.id;
    this.editando = true;
  }

  deletar(id: number): void {
    if (confirm('Deseja excluir esta receita?')) {
      this.receitaService.delete(id).subscribe({ next: () => this.carregar() });
    }
  }

  cancelar(): void {
    this.form = { nome: '', tempoPreparo: 0, custoAproximado: 0 };
    this.editando = false;
    this.idEditando = undefined;
  }

  abrirModalIngrediente(receita: Receita): void {
    this.receitaSelecionada = receita;
    this.ingredienteSelecionadoId = null;
    this.modalAberto = true;
  }

  fecharModal(): void {
    this.modalAberto = false;
    this.receitaSelecionada = undefined;
  }

  confirmarAddIngrediente(): void {
    if (!this.receitaSelecionada?.id || !this.ingredienteSelecionadoId) return;

    this.receitaService.addIngrediente(
      this.receitaSelecionada.id,
      this.ingredienteSelecionadoId
    ).subscribe({
      next: () => { this.carregar(); this.fecharModal(); }
    });
  }
}