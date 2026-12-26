import { FormControl, FormGroup, Validators } from '@angular/forms';

export interface AuthField {
  key: string;
  label: string;
  sample: string;
  secret?: boolean;
  minLength?: number;
}

export interface AuthMethod {
  id: string;
  label: string;
  fields: AuthField[];
  /** The HTTP header this method sends, with secrets hidden. */
  header: (value: Record<string, string>) => string;
}

export type AuthForm = FormGroup<Record<string, FormControl<string>>>;

const hidden = (value: string) => '•'.repeat(Math.min(value.length, 12));

/** Add a method here and the form, validation and preview all follow. */
export const authMethods: AuthMethod[] = [
  {
    id: 'basic',
    label: 'Basic',
    fields: [
      { key: 'username', label: 'Username', sample: 'demo-user' },
      { key: 'password', label: 'Password', sample: 'sample-pass', secret: true, minLength: 8 },
    ],
    header: (v) =>
      `Authorization: Basic ${v['username'] ?? ''}:${hidden(v['password'] ?? '')} (as Base64)`,
  },
  {
    id: 'api-key',
    label: 'API key',
    fields: [
      { key: 'name', label: 'Header name', sample: 'X-API-Key' },
      { key: 'value', label: 'Key', sample: 'sample-key-123', secret: true, minLength: 8 },
    ],
    header: (v) => `${v['name'] ?? ''}: ${hidden(v['value'] ?? '')}`,
  },
  {
    id: 'bearer',
    label: 'Bearer',
    fields: [
      { key: 'token', label: 'Token', sample: 'sample-token-456', secret: true, minLength: 8 },
    ],
    header: (v) => `Authorization: Bearer ${hidden(v['token'] ?? '')}`,
  },
];

export function buildForm(method: AuthMethod): AuthForm {
  const controls: Record<string, FormControl<string>> = {};
  for (const field of method.fields) {
    controls[field.key] = new FormControl(field.sample, {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(field.minLength ?? 1)],
    });
  }
  return new FormGroup(controls);
}
