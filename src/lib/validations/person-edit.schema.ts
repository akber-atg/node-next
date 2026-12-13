// app/person/schema.ts
import { z } from "zod";

export const personEditSchema = z.object({
  personId: z.preprocess(
    (val) => (val === "" || val === null ? undefined : Number(val)),
    z
      .number({ message: "Please select a person" })
      .int()
      .positive("Please select a valid person"),
  ),

  profile: z
    .string()
    .trim()
    .min(2, { message: "Message must be at least 30 characters." })
    .max(1000, { message: "Message cannot exceed 1000 characters." }),

  imageUrl: z
    .string()
    .trim()
    .min(2, { message: "Message must be at least 30 characters." })
    .max(1000, { message: "Message cannot exceed 1000 characters." }),
});

export type PersonEditFormData = z.infer<typeof personEditSchema>;
