import z from 'zod';

// Schema for signing users in
export const signInFormSchema = z.object({
  email: z.email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

// Schema for signing up a user
export const signUpFormSchema = z
  .object({
    name: z.string().min(3, 'Name must be at least 3 characters'),
    email: z.email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z
      .string()
      .min(6, 'Confirm password must be at least 6 characters'),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

// Schema for inserting events
export const insertEventschema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  slug: z.string().min(3, 'Slug must be at least 3 characters'),
  description: z.string().min(3, 'Description must be at least 3 characters'),
  audience: z.string(),
  organizer: z.string(),
  overview: z.string().min(3, 'Overview must be at least 3 characters'),
  location: z.string(),
  date: z.coerce.date(),
  image: z.instanceof(File).refine(file => file.size > 0, 'Image is required'),
  mode: z.string(),
  time: z.string(),
  price: z.coerce.number().int(),
});
