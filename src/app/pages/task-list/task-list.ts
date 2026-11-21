import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TaskService } from '../../services/task.service';
import { ModuleService } from '../../services/module.service';
import { Task, TaskInput, Priority } from '../../models/task.model';
import { StudyModule } from '../../models/module.model';

@Component({
  selector: 'app-task-list',
  imports: [
    DatePipe,
    RouterLink,
    MatButtonModule,
    MatCardModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatSelectModule,
  ],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList implements OnInit {
  private taskService = inject(TaskService);
  private moduleService = inject(ModuleService);
  private snackBar = inject(MatSnackBar);

  tasks = signal<Task[]>([]);
  modules = signal<StudyModule[]>([]);
  priorityFilter = signal<Priority | ''>('');

  // The tasks to show: all of them, or only the chosen priority
  visibleTasks = computed(() => {
    const priority = this.priorityFilter();
    return priority ? this.tasks().filter((t) => t.priority === priority) : this.tasks();
  });

  ngOnInit(): void {
    this.taskService.getTasks().subscribe((list) => this.tasks.set(list));
    this.moduleService.getModules().subscribe((list) => this.modules.set(list));
  }

  // A task only stores the module's id, so look up the name
  moduleName(id: string): string {
    return this.modules().find((m) => m._id === id)?.name ?? 'Unknown module';
  }

  toggleCompleted(task: Task): void {
    const input: TaskInput = {
      title: task.title,
      description: task.description,
      dueDate: task.dueDate,
      priority: task.priority,
      completed: !task.completed,
      module: task.module,
    };

    this.taskService.updateTask(task._id, input).subscribe({
      next: (updated) =>
        this.tasks.update((list) => list.map((t) => (t._id === task._id ? updated : t))),
      error: () => this.snackBar.open('Could not update the task', 'OK', { duration: 4000 }),
    });
  }

  deleteTask(task: Task): void {
    if (!confirm(`Delete ${task.title}?`)) return;

    this.taskService.deleteTask(task._id).subscribe({
      next: () => {
        this.tasks.update((list) => list.filter((t) => t._id !== task._id));
        this.snackBar.open('Task deleted', 'OK', { duration: 3000 });
      },
      error: () => this.snackBar.open('Could not delete the task', 'OK', { duration: 4000 }),
    });
  }
}
