'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { login, type LoginFormState } from './actions';

const initialState: LoginFormState = { error: null };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      aria-busy={pending}
      className="flex h-12 w-full items-center justify-center rounded-md bg-primary-600 text-base font-semibold text-white transition-colors hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? 'Signing in…' : 'Sign in'}
    </button>
  );
}

export function LoginForm({ redirectTo }: { redirectTo?: string }): React.ReactElement {
  const [state, formAction] = useActionState(login, initialState);

  return (
    <form
      action={formAction}
      className="space-y-5 rounded-lg border border-neutral-200 bg-white p-6 shadow-sm"
      noValidate
    >
      <input type="hidden" name="redirectTo" value={redirectTo ?? ''} />

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-neutral-700">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="h-12 w-full rounded-md border border-neutral-300 px-3 text-base text-neutral-900 focus:border-primary-600"
        />
      </div>

      <div>
        <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-neutral-700">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="h-12 w-full rounded-md border border-neutral-300 px-3 text-base text-neutral-900 focus:border-primary-600"
        />
      </div>

      {state.error && (
        <p role="alert" className="text-sm font-medium text-danger-600">
          {state.error}
        </p>
      )}

      <SubmitButton />
    </form>
  );
}
