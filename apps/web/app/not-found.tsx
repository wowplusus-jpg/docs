import Link from 'next/link';

export default function NotFound(): React.ReactElement {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-neutral-50 px-4 text-center">
      <h1 className="text-xl font-semibold text-neutral-900">Page not found</h1>
      <p className="max-w-md text-sm text-neutral-600">
        The page you&apos;re looking for doesn&apos;t exist or hasn&apos;t been built yet.
      </p>
      <Link
        href="/"
        className="rounded-md bg-primary-600 px-4 py-2 text-sm font-semibold text-white hover:bg-primary-700"
      >
        Back to dashboard
      </Link>
    </main>
  );
}
