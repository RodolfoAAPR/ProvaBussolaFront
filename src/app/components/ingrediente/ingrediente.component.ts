import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IngredienteService } from '../../services/ingrediente.service';
import { Ingrediente } from '../../models/models';

@Component({
  selector: 'app-ingrediente',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ingrediente.component.html'
})
export class IngredienteComponent implements OnInit {

  ingredientes: Ingrediente[] = [];
  form: Ingrediente = { nome: '' };
  editando = false;
  idEditando?: number;

  constructor(private service: IngredienteService) {}

  ngOnInit(): void {
    this.carregar();
  }

  carregar(): void {
    this.service.getAll().subscribe({
      next: (data) => this.ingredientes = data,
      error: (err) => console.error('Erro ao carregar ingredientes', err)
    });
  }

  salvar(): void {
    if (!this.form.nome.trim()) return;

    if (this.editando && this.idEditando) {
      this.service.update(this.idEditando, this.form).subscribe({
        next: () => { this.carregar(); this.cancelar(); }
      });
    } else {
      this.service.create(this.form).subscribe({
        next: () => { this.carregar(); this.cancelar(); }
      });
    }
  }

  editar(ingrediente: Ingrediente): void {
    this.form = { ...ingrediente };
    this.idEditando = ingrediente.id;
    this.editando = true;
  }

  deletar(id: number): void {
    if (confirm('Deseja excluir este ingrediente?')) {
      this.service.delete(id).subscribe({ next: () => this.carregar() });
    }
  }

  cancelar(): void {
    this.form = { nome: '' };
    this.editando = false;
    this.idEditando = undefined;
  }
}