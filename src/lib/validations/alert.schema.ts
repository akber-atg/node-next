
import { z } from "zod";

export const alertSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(2, { message: "Title must be at least 2 characters." })
      .max(50, { message: "Title cannot exceed 50 characters." }),

    details: z
      .string()
      .trim()
      .min(2, { message: "Details must be at least 2 characters." })
      .max(50, { message: "Details cannot exceed 50 characters." }),

    categoryId: z
      .string()
      .trim()
      .min(2, { message: "Details must be at least 2 characters." })
      .max(50, { message: "Details cannot exceed 50 characters." }),

    startingDate: z
      .string()
      .min(1, { message: "Starting date is required." })
      .refine(
        (value) => {
          if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

          const selected = new Date(`${value}T00:00:00`);
          if (isNaN(selected.getTime())) return false;

          // Verify that the date is a real calendar date.
          if (selected.toLocaleDateString("en-CA") !== value) return false;

          const today = new Date();
          today.setHours(0, 0, 0, 0);

          return selected >= today;
        },
        { message: "Starting date must be today or later." }
      ),

    endingDate: z
      .string()
      .min(1, { message: "Ending date is required." })
      .refine(
        (value) => /^\d{4}-\d{2}-\d{2}$/.test(value),
        { message: "Please enter a valid ending date." }
      ),

      url: z.string().optional()
  })
  .refine(
    (data) => {
      if (!data.startingDate || !data.endingDate) return true;

      return data.endingDate > data.startingDate;
    },
    {
      message: "Ending date must be after starting date.",
      path: ["endingDate"],
    }
  );

export type AlertFormData = z.infer<typeof alertSchema>;
