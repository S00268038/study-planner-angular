import { Component, OnInit, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TaskService } from '../../services/task.service';
import { ModuleService } from '../../services/module.service';
import { Priority, TaskInput } from '../../models/task.model';
import { StudyModule } from '../../models/module.model';

@Component({
  selector: 'app-task-form',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
  ],
  templateUrl: './task-form.html',
  styleUrl: './task-form.scss',
})
export class TaskForm implements OnInit {
  private fb = inject(FormBuilder);
  private taskService = inject(TaskService);
  private moduleService = inject(ModuleService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  // Filled in from the address when editing (/tasks/<id>/edit). Empty when adding.
  readonly id = input<string>();

  modules = signal<StudyModule[]>([]);
  saving = signal(false);

  taskForm = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]],
    description: ['', [Validators.maxLength(200)]],
    dueDate: ['', [Validators.required]],
    priority: ['medium' as Priority, [Validators.required]],
    module: ['', [Validators.required]],
    completed: [false],
  });

  ngOnInit(): void {
    // Fill the module dropdown
    this.moduleService.getModules().subscribe((list) => this.modules.set(list));

    // When editing: fetch the task and fill the boxes in
    const id = this.id();
    if (id) {
      this.taskService.getTask(id).subscribe((t) =>
        this.taskForm.patchValue({
          title: t.title,
          description: t.description ?? '',
          dueDate: t.dueDate.slice(0, 10), // "2026-11-15T00:00..." becomes "2026-11-15"
          priority: t.priority,
          module: t.module,
          completed: t.completed,
        }),
      );
    }
  }

  onSubmit(): void {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    this.saving.set(true);

    const values = this.taskForm.getRawValue();
    const input: TaskInput = {
      ...values,
      description: values.description || undefined, // leave it out if empty
    };

    // Editing sends a PUT (update); adding sends a POST (create)
    const id = this.id();
    const request = id ? this.taskService.updateTask(id, input) : this.taskService.addTask(input);

    request.subscribe({
      next: () => {
        this.snackBar.open('Task saved', 'OK', { duration: 3000 });
        this.router.navigate(['/tasks']);
      },
      error: () => {
        this.saving.set(false);
        this.snackBar.open('Could not save the task', 'OK', { duration: 4000 });
      },
    });
  }
}