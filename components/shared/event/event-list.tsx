import { EventData } from '@/types';
import EventCard from './event-card';

type Props = {
  data: EventData[];
  title: string;
};

export default function EventList({ data, title }: Props) {
  return (
    <div>
      <h2 className="h3-bold mb-4">{title}</h2>
      {data.length > 0 ? (
        <div className="grid grid-cols-3 gap-5">
          {data.map((event: EventData) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <div>
          <p>No events found</p>
        </div>
      )}
    </div>
  );
}
