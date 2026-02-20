import { z } from 'zod';

export const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  displayName: z.string().min(2),
});

export const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export const ClaimKeySchema = z.object({
  claimCode: z.string(),
  keyPublicId: z.string().optional(),
});

export const TapSchema = z.object({
  keyPublicId: z.string(),
  eventId: z.string().optional(),
});
