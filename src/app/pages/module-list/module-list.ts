import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatCardModule } from '@angular/material/card';
import { ModuleService } from '../../services/module.service';
import { StudyModule } from '../../models/module.model';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-module-list',
  imports: [MatCardModule, RouterLink, MatButtonModule],
  templateUrl: './module-list.html',
  styleUrl: './module-list.scss',
})
export class ModuleList {
  private moduleService = inject(ModuleService);

  // Asks the server for all modules, and updates the screen when they arrive
  modules = toSignal(this.moduleService.getModules(), { initialValue: [] as StudyModule[] });
}