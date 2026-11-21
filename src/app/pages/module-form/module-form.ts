import { Component, OnInit, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ModuleService } from '../../services/module.service';

@Component({
  selector: 'app-module-form',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  ],
  templateUrl: './module-form.html',
  styleUrl: './module-form.scss',
})
export class ModuleForm implements OnInit {
  private fb = inject(FormBuilder);
  private moduleService = inject(ModuleService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  // Filled in from the address when editing (/modules/<id>/edit). Empty when adding.
  readonly id = input<string>();

  saving = signal(false);

  moduleForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(60)]],
    code: ['', [Validators.required, Validators.pattern(/^[A-Za-z]{3,4}[0-9]{5}$/)]],
    lecturer: ['', [Validators.required, Validators.minLength(2)]],
    semester: [1, [Validators.required, Validators.min(1), Validators.max(2)]],
  });

  // When editing: fetch the module and fill the boxes in
  ngOnInit(): void {
    const id = this.id();
    if (id) {
      this.moduleService.getModule(id).subscribe((m) =>
        this.moduleForm.patchValue({
          name: m.name,
          code: m.code,
          lecturer: m.lecturer,
          semester: m.semester,
        }),
      );
    }
  }

  onSubmit(): void {
    if (this.moduleForm.invalid) {
      this.moduleForm.markAllAsTouched();
      return;
    }

    this.saving.set(true);

    const id = this.id();
    const values = this.moduleForm.getRawValue();

    // Editing sends a PUT (update); adding sends a POST (create)
    const request = id
      ? this.moduleService.updateModule(id, values)
      : this.moduleService.addModule(values);

    request.subscribe({
      next: () => {
        this.snackBar.open('Module saved', 'OK', { duration: 3000 });
        this.router.navigate(['/modules']);
      },
      error: () => {
        this.saving.set(false);
        this.snackBar.open('Could not save the module', 'OK', { duration: 4000 });
      },
    });
  }
}
