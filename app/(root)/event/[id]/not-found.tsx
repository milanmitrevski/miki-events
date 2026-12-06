import Link from 'next/link';

export default function EventNotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">Event Not Found</h1>

      <p className="text-muted-foreground">
        Sorry, this event doesn&apos;t exist or may have been removed.
      </p>

      <Link
        href="/"
        className="rounded-md bg-primary px-5 py-2 text-primary-foreground"
      >
        Back to Home
      </Link>
    </div>
  );
}
