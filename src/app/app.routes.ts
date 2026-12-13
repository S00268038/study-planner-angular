import { Routes } from '@angular/router';
import { ModuleList } from './pages/module-list/module-list';
import { ModuleForm } from './pages/module-form/module-form';
import { TaskList } from './pages/task-list/task-list';
import { TaskForm } from './pages/task-form/task-form';
import { authGuard } from './guards/auth.guard';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';

export const routes: Routes = [
  { path: '', redirectTo: 'modules', pathMatch: 'full' },
  { path: 'modules', component: ModuleList, canActivate: [authGuard] },
  { path: 'modules/new', component: ModuleForm, canActivate: [authGuard] },
  { path: 'modules/:id/edit', component: ModuleForm, canActivate: [authGuard] },
  { path: 'tasks', component: TaskList, canActivate: [authGuard] },
  { path: 'tasks/new', component: TaskForm, canActivate: [authGuard] },
  { path: 'tasks/:id/edit', component: TaskForm, canActivate: [authGuard] },
  { path: 'login', component: Login, canActivate: [authGuard] },
{ path: 'register', component: Register, canActivate: [authGuard] },
];