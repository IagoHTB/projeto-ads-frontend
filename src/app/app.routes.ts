import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';
import { Login } from './features/auth/login/login';
import { CategoriaLista } from './features/categorias/categoria-lista/categoria-lista';
import { LancamentoLista } from './features/lancamentos/lancamento-lista/lancamento-lista';
import { authGuard } from './core/guards/auth-guard';
import { roleGuard } from './core/guards/role-guard';
import { UsuarioLista } from './features/usuarios/usuario-lista/usuario-lista';
import { UsuarioForm } from './features/usuarios/usuario-form/usuario-form';
import { Dashboard } from './features/dashboard/dashboard';

export const routes: Routes = [
  { path: 'login', component: Login },
  {
    path: '', component: MainLayout,
    canActivate: [authGuard], canActivateChild: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'lancamentos' },
      { path: 'categorias', component: CategoriaLista, canActivate: [roleGuard], data: { perfis: ['ADMIN'] } },
      { path: 'lancamentos', component: LancamentoLista },
      { path: 'dashboard', component: Dashboard },
      { path: 'usuarios', component: UsuarioLista, canActivate: [roleGuard], data: { perfis: ['ADMIN'] } },
      { path: 'usuarios/novo', component: UsuarioForm, canActivate: [roleGuard], data: { perfis: ['ADMIN'] } },
      { path: 'usuarios/:id/editar', component: UsuarioForm, canActivate: [roleGuard], data: { perfis: ['ADMIN'] } }
    ]
  },
  { path: '**', redirectTo: 'lancamentos' }
];
