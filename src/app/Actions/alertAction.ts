'use server';
import { alertSchema } from '../../lib/validations/alert.schema';
import { revalidatePath } from "next/cache";

export type ActionResponse = {
    success: boolean;
    errors?: Record<string, string>;
    message?: string;
};
export async function alertAction(_prevState: ActionResponse | null, formData: FormData): Promise<ActionResponse> {

    // Convert FormData to a plain object
    const data = Object.fromEntries(formData.entries());
    // now validate agains schema
    const validatedData = alertSchema.safeParse(data);

    if (!validatedData.success) {
        const fieldErrors: Record<string, string> = {};
        validatedData.error.issues.forEach((err) => {
            const fieldName = err.path[0] as string;
            fieldErrors[fieldName] = err.message;
        });
        return {
            success: false,
            errors: fieldErrors,
        };
    }

    try {


        const response = await fetch("http://localhost:3000/api/alert", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(validatedData.data),
        });


        const result = await response.json();

        console.log("API response:", result);

        if (response.ok && result.success) {
            console.log("Alert submitted successfully", result.data);
        } else {
            console.error("Alert submission failed:", result.error);
        }
        
        revalidatePath("/alerts");

    } catch (error) {
        console.error("API request failed:", error);
    }

    return {
        success: true,
        message:  "Alert added successfully",
    };
}
