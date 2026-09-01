'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}): React.ReactElement {
  return (
    <html lang="en">
      <body>
        <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-neutral-50 px-4 text-center">
          <h1 className="text-xl font-semibold text-neutral-900">Something went wrong</h1>
          <p className="max-w-md text-sm text-neutral-600">
            {error.digest
              ? `Reference: ${error.digest}. Please try again or contact your administrator.`
              : 'Please try again or contact your administrator.'}
          </p>
          <button
            type="button"
            onClick={reset}
            className="rounded-md bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700"
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
