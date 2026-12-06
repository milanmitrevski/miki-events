'use server';

import { prisma } from '@/app/database/db';
import { formatError } from '../utils';
import { insertEventschema } from '../validators';
import {
  CloudinaryUploadResult,
  uploadToCloudinary,
} from '@/app/services/cloudinary';
import { auth } from '../auth';
import { headers } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

// Create a event
export async function createEvent(prevState: unknown, formData: FormData) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return {
        success: false,
        message: 'You must be logged in to create an event.',
      };
    }

    const event = insertEventschema.parse({
      title: formData.get('title'),
      slug: formData.get('slug'),
      description: formData.get('description'),
      audience: formData.get('audience'),
      organizer: formData.get('organizer'),
      overview: formData.get('overview'),
      image: formData.get('image'),
      location: formData.get('location'),
      date: formData.get('date'),
      mode: formData.get('mode'),
      time: formData.get('time'),
      price: formData.get('price'),
    });

    const imageData: CloudinaryUploadResult = await uploadToCloudinary(
      event.image,
    );

    await prisma.event.create({
      data: {
        title: event.title,
        slug: event.slug,
        description: event.description,
        audience: event.audience,
        organizer: event.organizer,
        overview: event.overview,
        location: event.location,
        date: event.date,
        mode: event.mode,
        time: event.time,
        price: event.price,
        image: imageData.secure_url,
        ownerId: session.user.id,
      },
    });

    revalidatePath('/events');
  } catch (error) {
    return { success: false, message: formatError(error) };
  }

  redirect('/');
}

// Delete a event
export async function deleteEvent(id: string) {
  try {
    const eventExists = await prisma.event.findFirst({
      where: { id: id },
    });

    if (!eventExists) {
      throw new Error('Event not found.');
    }

    await prisma.event.delete({ where: { id } });

    revalidatePath('/events');

    return {
      success: true,
      message: 'Event deleted successfully.',
    };
  } catch (error) {
    return { success: false, message: formatError(error) };
  }
}

// Get all events
export async function getAllEvents() {
  const data = await prisma.event.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  });

  const dataCount = await prisma.event.count();

  return { data, dataCount };
}

export async function getEventById(id: string) {
  try {
    const event = await prisma.event.findUnique({
      where: { id: id },
    });

    if (!event) {
      return null;
    }

    return event;
  } catch (error) {
    return { success: false, message: formatError(error) };
  }
}
