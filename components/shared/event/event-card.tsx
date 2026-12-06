'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { EventData } from '@/types';
import { authClient } from '@/lib/auth-client';
import { Button } from '@/components/ui/button';
import { deleteEvent } from '@/lib/actions/event.actions';

type Props = {
  event: EventData;
};

export default function EventCard({ event }: Props) {
  const { data: session } = authClient.useSession();
  const createdBySignedUser = session?.user.id === event.ownerId;

  async function handleDeleteEvent(id: string) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this event?',
    );
    if (!confirmed) {
      return;
    }

    await deleteEvent(id);
  }

  return (
    <Card className="w-full bg-transparent">
      <CardHeader>
        <Link href={`/event/${event.id}`}>
          <Image
            src={event.image}
            alt={event.slug}
            height={500}
            width={500}
            priority={true}
            className="rounded"
          />
        </Link>
      </CardHeader>
      <CardContent className="p-4 grslug gap-4">
        <div className="text-xs">{event.description}</div>
        <Link href={`/event/${event.id}`}>
          <h2 className="text-sm font-medium">{event.title}</h2>
        </Link>
        {createdBySignedUser && (
          <Button
            variant="default"
            className="cursor-pointer"
            onClick={() => handleDeleteEvent(event.id)}
          >
            Delete Event
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
