'use client';

import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { UserIcon } from 'lucide-react';
import { authClient } from '@/lib/auth-client';
import { Button } from '@/components/ui/button';
import { signOutUser } from '@/lib/actions/user.actions';

export default function UserButton() {
  const { data: session } = authClient.useSession();

  if (!session) {
    return (
      <Button variant="default">
        <Link href="/sign-in" className="flex-between items-center gap-2">
          <UserIcon /> Sign In
        </Link>
      </Button>
    );
  }

  const firstInitial = session?.user?.name?.charAt(0).toUpperCase() ?? 'U';

  return (
    <div className="flex gap-2 items-center">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button variant="outline" className="cursor-pointer">
              {firstInitial}
            </Button>
          }
        ></DropdownMenuTrigger>
        <DropdownMenuContent className="w-50" align="end">
          <DropdownMenuGroup>
            <DropdownMenuLabel>
              <div className="flex flex-col space-y-1">
                <div className="text-sm font-extrabold">
                  {session?.user?.name}
                </div>
                <div className="text-sm text-muted-foreground leading-none">
                  {session?.user?.email}
                </div>
              </div>
            </DropdownMenuLabel>
          </DropdownMenuGroup>
          <DropdownMenuItem>
            <Button
              variant="outline"
              className="cursor-pointer w-full"
              type="button"
              onClick={() => signOutUser()}
            >
              Sign Out
            </Button>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
