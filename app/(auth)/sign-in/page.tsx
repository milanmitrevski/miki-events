import Link from 'next/link';
import { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { connection } from 'next/server';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import CredentialsSignInForm from './credentials-signin-form';
import { APP_NAME } from '@/lib/constants';
import { auth } from '@/lib/auth';

export const metadata: Metadata = {
  title: 'Sign In',
};

export const instant = false;

export default async function SignInPage() {
  await connection();

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) {
    redirect('/');
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <Card className="bg-transparent">
        <CardHeader className="space-y-4">
          <Link href="/" className="flex-center font-bold text-2xl">
            {APP_NAME} Home
          </Link>
          <CardTitle className="flex-center">Sign In</CardTitle>
          <CardDescription className="flex-center">
            Sign in to your account
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <CredentialsSignInForm />
        </CardContent>
      </Card>
    </div>
  );
}
