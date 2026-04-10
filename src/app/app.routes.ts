import { Routes } from '@angular/router';
import { ReceitaComponent } from './components/receita/receita.component';
import { IngredienteComponent } from './components/ingrediente/ingrediente.component';

export const routes: Routes = [
  { path: '', redirectTo: 'receitas', pathMatch: 'full' },
  { path: 'receitas', component: ReceitaComponent },
  { path: 'ingredientes', component: IngredienteComponent },
];