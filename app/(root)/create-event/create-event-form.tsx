'use client';

import Link from 'next/link';
import { useFormStatus } from 'react-dom';
import { useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { createEvent } from '@/lib/actions/event.actions';

function CreateEventButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      disabled={pending}
      className="cursor-pointer"
      variant="default"
      type="submit"
    >
      {pending ? 'Creating...' : 'Create Event'}
    </Button>
  );
}

export default function CreateEventForm() {
  const [data, action] = useActionState(createEvent, {
    success: false,
    message: '',
  });

  return (
    <form className="flex flex-col gap-4" action={action}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div>
          <Label htmlFor="title" className="pb-1">
            Title
          </Label>
          <Input
            id="title"
            name="title"
            type="text"
            required
            autoComplete="title"
          />
        </div>
        <div>
          <Label htmlFor="description" className="pb-1">
            Description
          </Label>
          <Input
            id="description"
            name="description"
            type="text"
            required
            autoComplete="description"
          />
        </div>
        <div>
          <Label htmlFor="overview" className="pb-1">
            Overview
          </Label>
          <Input
            id="overview"
            name="overview"
            type="text"
            required
            autoComplete="overview"
          />
        </div>
        <div>
          <Label htmlFor="image" className="pb-1">
            Image
          </Label>
          <Input
            id="image"
            name="image"
            type="file"
            required
            autoComplete="image"
          />
        </div>
        <div>
          <Label htmlFor="location" className="pb-1">
            Location
          </Label>
          <Input
            id="location"
            name="location"
            type="text"
            required
            autoComplete="location"
          />
        </div>
        <div>
          <Label htmlFor="date" className="pb-1">
            Date
          </Label>
          <Input
            id="date"
            name="date"
            type="date"
            required
            autoComplete="date"
          />
        </div>
        <div>
          <Label htmlFor="time" className="pb-1">
            Time
          </Label>
          <Input
            id="time"
            name="time"
            type="time"
            required
            autoComplete="time"
          />
        </div>
        <div>
          <Label htmlFor="mode" className="pb-1">
            Mode
          </Label>
          <Input
            id="mode"
            name="mode"
            type="text"
            required
            autoComplete="mode"
          />
        </div>
        <div>
          <Label htmlFor="audience" className="pb-1">
            Audience
          </Label>
          <Input
            id="audience"
            name="audience"
            type="text"
            required
            autoComplete="audience"
          />
        </div>
        <div>
          <Label htmlFor="organizer" className="pb-1">
            Organizer
          </Label>
          <Input
            id="organizer"
            name="organizer"
            type="text"
            required
            autoComplete="organizer"
          />
        </div>
        <div>
          <Label htmlFor="slug" className="pb-1">
            Slug
          </Label>
          <Input
            id="slug"
            name="slug"
            type="text"
            required
            autoComplete="slug"
          />
        </div>
        <div>
          <Label htmlFor="price" className="pb-1">
            Price
          </Label>
          <Input
            id="price"
            name="price"
            type="number"
            required
            autoComplete="price"
          />
        </div>
      </div>

      {data && !data.success && (
        <div className="text-center text-destructive">{data.message}</div>
      )}

      <div className="flex justify-center gap-3">
        <Link href="/">
          <Button className="cursor-pointer w-30 self-center" variant="outline">
            Cancel
          </Button>
        </Link>
        <CreateEventButton />
      </div>
    </form>
  );
}
