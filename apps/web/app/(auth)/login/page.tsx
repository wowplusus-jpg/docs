import type { Metadata } from 'next';
import { LoginForm } from './login-form';

export const metadata: Metadata = { title: 'Sign in' };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirectTo?: string }>;
}): Promise<React.ReactElement> {
  const { redirectTo } = await searchParams;

  return (
    <>
      <h1 className="mb-6 text-center text-xl font-semibold text-neutral-900">
        Sign in to your account
      </h1>
      <LoginForm redirectTo={redirectTo} />
    </>
  );
}
