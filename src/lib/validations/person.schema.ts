// app/person/schema.ts
import { z } from "zod";

export const personSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, { message: "Full name must be at least 8 characters." })
    .max(50, { message: "Full name cannot exceed 50 characters." }),
  lastName: z
    .string()
    .trim()
    .min(2, { message: "Full name must be at least 8 characters." })
    .max(50, { message: "Full name cannot exceed 50 characters." }),

  categoryId: z.preprocess(
    (val) => (val === "" || val === null ? undefined : Number(val)),
    z.number({ message: "Please select an option" }).int().positive("Please select a valid category"),
  ),

  profile: z
    .string()
    .trim()
    .min(2, { message: "Message must be at least 30 characters." })
    .max(1000, { message: "Message cannot exceed 1000 characters." }),

  image_url: z.string().trim().min(5, { message: "Image Url must be at least 5 characters." }),
});

export type PersonFormData = z.infer<typeof personSchema>;
