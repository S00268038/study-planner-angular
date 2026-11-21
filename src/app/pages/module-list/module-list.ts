import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ModuleService } from '../../services/module.service';
import { StudyModule } from '../../models/module.model';

@Component({
  selector: 'app-module-list',
  imports: [MatCardModule, MatButtonModule, RouterLink],
  templateUrl: './module-list.html',
  styleUrl: './module-list.scss',
})
export class ModuleList implements OnInit {
  private moduleService = inject(ModuleService);
  private snackBar = inject(MatSnackBar);

  modules = signal<StudyModule[]>([]);

  // Runs once when the screen opens: ask the server for all modules
  ngOnInit(): void {
    this.moduleService.getModules().subscribe((list) => this.modules.set(list));
  }

  deleteModule(module: StudyModule): void {
    if (!confirm(`Delete ${module.name}?`)) return;

    this.moduleService.deleteModule(module._id).subscribe({
      next: () => {
        // Remove it from the screen too, now the database no longer has it
        this.modules.update((list) => list.filter((m) => m._id !== module._id));
        this.snackBar.open('Module deleted', 'OK', { duration: 3000 });
      },
      error: () => this.snackBar.open('Could not delete the module', 'OK', { duration: 4000 }),
    });
  }
}