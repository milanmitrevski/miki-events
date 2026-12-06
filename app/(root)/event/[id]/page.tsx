import { Metadata } from 'next';
import { Suspense } from 'react';
import EventDetail from '@/components/EventDetail';

export const metadata: Metadata = {
  title: 'Event Details',
};

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EventDetailsPage({ params }: Props) {
  return (
    <Suspense fallback={<h2 className="text-center">Loading...</h2>}>
      <EventDetail params={params} />
    </Suspense>
  );
}
