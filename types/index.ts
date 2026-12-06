import { Event } from '@/lib/generated/prisma/client';

// Event returned from PostgreSQL
export type EventData = Event;

// Event form data
export type EventFormData = {
  title: string;
  slug: string;
  description: string;
  audience: string;
  organizer: string;
  overview: string;
  location: string;
  date: Date;
  image: File;
  mode: string;
  time: string;
  price: number;
};
