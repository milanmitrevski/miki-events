'use client';

import Link from 'next/link';
import ModeToggle from './mode-toggle';
import UserButton from './user-button';
import { Button } from '@/components/ui/button';
import { APP_NAME } from '@/lib/constants';
import { Calendar } from 'lucide-react';

export default function Header() {
  return (
    <header className="w-full border-b">
      <div className="wrapper lg:flex lg:justify-between lg:items-center ">
        <div className="text-center lg:flex-start">
          <Link href="/">
            <span className="font-bold text-2xl">{APP_NAME}</span>
          </Link>
        </div>
        <div className="flex justify-around gap-3 pt-3">
          <ModeToggle />
          <Button variant="outline">
            <Link
              href="/create-event"
              className="flex-between items-center gap-2"
            >
              <Calendar /> Create Event
            </Link>
          </Button>
          <UserButton />
        </div>
      </div>
    </header>
  );
}
