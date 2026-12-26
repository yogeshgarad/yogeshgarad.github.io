import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule } from '@angular/forms';
import { map, startWith, switchMap } from 'rxjs';
import { AuthField, authMethods, buildForm } from './auth-schema';

/** A small schema-driven form: one list of fields creates the inputs, validation and preview. */
@Component({
  selector: 'app-auth-demo',
  imports: [ReactiveFormsModule],
  templateUrl: './auth-demo.html',
  styleUrl: './auth-demo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthDemo {
  protected readonly methods = authMethods;
  protected readonly method = signal(authMethods[0]);
  protected readonly form = computed(() => buildForm(this.method()));

  /** Changes on every edit, and follows the new form when the method changes. */
  private readonly edits = toSignal(
    toObservable(this.form).pipe(
      switchMap((form) =>
        form.valueChanges.pipe(
          startWith(null),
          map(() => ({ form })),
        ),
      ),
    ),
  );

  protected readonly header = computed(() => {
    this.edits();
    return this.method().header(this.form().getRawValue());
  });

  protected readonly errors = computed(() => {
    this.edits();
    const form = this.form();
    return Object.fromEntries(
      this.method().fields.map((field) => [
        field.key,
        this.errorFor(field, form.controls[field.key].errors),
      ]),
    );
  });

  protected readonly valid = computed(() => Object.values(this.errors()).every((error) => !error));

  private errorFor(field: AuthField, errors: Record<string, unknown> | null): string {
    if (errors?.['required']) return `Enter the ${field.label.toLowerCase()}.`;
    if (errors?.['minlength']) return `Use at least ${field.minLength} characters.`;
    return '';
  }
}
