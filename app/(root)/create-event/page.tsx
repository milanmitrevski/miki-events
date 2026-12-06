import { Metadata } from 'next';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import CreateEventForm from './create-event-form';

export const metadata: Metadata = {
  title: 'Create Event',
};

export const instant = false;

export default async function NewEventPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect('/');
  }

  return (
    <>
      <h3 className="mb-8 font-bold uppercase">Create a new event</h3>
      <CreateEventForm />
    </>
  );
}
