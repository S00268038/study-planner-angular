import { Routes } from '@angular/router';
import { ModuleList } from './pages/module-list/module-list';
import { ModuleForm } from './pages/module-form/module-form';
import { TaskList } from './pages/task-list/task-list';

export const routes: Routes = [
  { path: '', redirectTo: 'modules', pathMatch: 'full' },
  { path: 'modules', component: ModuleList },
  { path: 'modules/new', component: ModuleForm },
  { path: 'modules/:id/edit', component: ModuleForm },
  { path: 'tasks', component: TaskList },
];