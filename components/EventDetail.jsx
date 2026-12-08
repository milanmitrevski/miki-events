import Image from 'next/image';
import {
  CalendarCheck2,
  ChevronRight,
  ChevronsLeftRightEllipsis,
  Clock,
  MapPin,
  UserGroup,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatDateTime } from '@/lib/utils';
import { getEventById } from '@/lib/actions/event.actions';
import { notFound } from 'next/navigation';

export default async function EventDetail({ params }) {
  const { id } = await params;
  const currentEvent = await getEventById(id);

  if (!currentEvent) {
    notFound();
  }

  return (
    <section className="flex flex-col items-start mt-3">
      <div className="flex flex-col lg:w-2/3">
        <h1 className="text-3xl lg:text-5xl font-bold pb-3">
          {currentEvent?.title}
        </h1>
        <p className="font-semibold">{currentEvent?.description}</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 w-3/3 items-start mt-8">
        <div className="flex flex-col flex-2 gap-8">
          <Image
            src={currentEvent?.image}
            alt="Event Banner"
            width={400}
            height={400}
            className="rounded self-center lg:self-start w-full h-auto"
          />

          <section className="flex-col pt-4 max-w-3xl">
            <h2 className="font-semibold text-2xl">Overview</h2>
            <p>{currentEvent?.overview}</p>
            <div className="flex gap-1 py-2">
              <ChevronRight />
              <p>{currentEvent?.slug}</p>
            </div>
          </section>

          <section className="flex-col">
            <h2 className="font-semibold text-2xl pb-2">Event Details</h2>
            <div className="flex gap-2 mb-1">
              <CalendarCheck2 />
              <p>{formatDateTime(currentEvent?.date)}</p>
            </div>
            <div className="flex gap-2 mb-1">
              <Clock />
              <p>{currentEvent?.time}</p>
            </div>
            <div className="flex gap-2 mb-1">
              <MapPin />
              <p>{currentEvent?.location}</p>
            </div>
            <div className="flex gap-2 mb-1">
              <ChevronsLeftRightEllipsis />
              <p>{currentEvent?.mode}</p>
            </div>
            <div className="flex gap-2 mb-1">
              <UserGroup />
              <p>{currentEvent?.audience}</p>
            </div>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="font-semibold text-2xl">Organizer</h2>
            <p>{currentEvent?.organizer}</p>
            <h3>Price: €{currentEvent.price}</h3>
          </section>
        </div>

        <aside className="flex-1 w-full p-4 lg:border-l border-gray-700 gap-6 px-5">
          <Card className="bg-transparent p-4">
            <h2 className="font-semibold text-2xl">Book Your Spot</h2>
            <p>Be the first to book!</p>
            <form className="flex flex-col gap-4">
              <Label htmlFor="email">Email address</Label>
              <Input type="email" placeholder="Enter your email address" />
              <Button variant="default" className="cursor-pointer">
                Submit
              </Button>
            </form>
          </Card>
        </aside>
      </div>
    </section>
  );
}
