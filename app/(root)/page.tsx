import { connection } from 'next/server';
import EventList from '@/components/shared/event/event-list';
import { getAllEvents } from '@/lib/actions/event.actions';
import { Suspense } from 'react';

async function EventsContent() {
  await connection();

  const { data, dataCount } = await getAllEvents();

  return (
    <EventList
      data={data}
      title={`Showing ${dataCount} Of The Latest Events`}
    />
  );
}

export default async function Home() {
  return (
    <Suspense
      fallback={<p className="text-center">Loading latest events...</p>}
    >
      <EventsContent />
    </Suspense>
  );
}
