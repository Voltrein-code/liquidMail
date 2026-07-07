import { z } from 'zod'

export const addAccountSchema = z.object({
  email: z.string().email(),
  displayName: z.string().min(1).max(80),
  password: z.string().min(1),
  imapHost: z.string().min(1),
  imapPort: z.coerce.number().int().positive(),
  smtpHost: z.string().min(1),
  smtpPort: z.coerce.number().int().positive(),
  secure: z.boolean()
})
