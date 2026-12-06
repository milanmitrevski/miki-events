'use server';

import { signInFormSchema, signUpFormSchema } from '../validators';
import { auth } from '../auth';
import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { isRedirectError } from 'next/dist/client/components/redirect-error';
import { formatError } from '../utils';

// Sign up user
export async function signUpUser(prevState: unknown, formData: FormData) {
  try {
    const user = signUpFormSchema.parse({
      name: formData.get('name'),
      email: formData.get('email'),
      password: formData.get('password'),
      confirmPassword: formData.get('confirmPassword'),
    });

    await auth.api.signUpEmail({
      body: {
        email: user.email,
        password: user.password,
        name: user.name,
      },
    });

    await auth.api.signInEmail({
      body: {
        email: user.email,
        password: user.password,
      },
      headers: await headers(),
    });

    redirect('/');
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }
    return { success: false, message: formatError(error) };
  }
}

// Sign in the user with credentials
export async function signInWithCredentials(
  prevState: unknown,
  formData: FormData,
) {
  const user = signInFormSchema.parse({
    email: formData.get('email'),
    password: formData.get('password'),
  });

  try {
    await auth.api.signInEmail({
      body: {
        email: user.email,
        password: user.password,
      },
      headers: await headers(),
    });

    redirect('/');
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }
    return { success: false, message: 'Invalid email or password.' };
  }
}

// Sign user out
export async function signOutUser() {
  await auth.api.signOut({
    headers: await headers(),
  });

  redirect('/sign-in');
}
