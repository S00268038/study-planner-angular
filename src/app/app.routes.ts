import { Routes } from '@angular/router';
import { ModuleList } from './pages/module-list/module-list';
import { ModuleForm } from './pages/module-form/module-form';

export const routes: Routes = [
  { path: '', redirectTo: 'modules', pathMatch: 'full' },
  { path: 'modules', component: ModuleList },
  { path: 'modules/new', component: ModuleForm },
  { path: 'modules/:id/edit', component: ModuleForm },
];