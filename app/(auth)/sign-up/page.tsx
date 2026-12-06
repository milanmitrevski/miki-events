import Link from 'next/link';
import { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { APP_NAME } from '@/lib/constants';
import { auth } from '@/lib/auth';
import SignUpForm from './sign-up-form';

export const metadata: Metadata = {
  title: 'Sign Up',
};

export const instant = false;

export default async function SignUpPage() {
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
          <CardTitle className="flex-center">Create Account</CardTitle>
          <CardDescription className="flex-center">
            Enter your information below to sign up
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <SignUpForm />
        </CardContent>
      </Card>
    </div>
  );
}
