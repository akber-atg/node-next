'use server';

import { revalidatePath } from "next/cache";

export type ActionResponse = {
    success: boolean;
    errors?: Record<string, string>;
    message?: string;
};
export async function questionAction(_prevState: ActionResponse | null, formData: FormData): Promise<ActionResponse> {

    const data = Object.fromEntries(formData.entries());

    try {

        if (data.mode === "add") {
            const response = await fetch("http://localhost:3000/api/questions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (response.ok && result.success) {
                console.log("Question Addedd successfully");
            } else {
                console.error("Question submission failed:");
            }

            revalidatePath("/person/questions");
        }
        else if (data.mode === "edit") {
            try {
                const response = await fetch("http://localhost:3000/api/questions", {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        question_id: data.question_id,
                        description: data.description,
                    }),
                });

                if (!response.ok) {
                    throw new Error("Failed to update question");
                }

                const result = await response.json();
                console.log("Question updated:", result);
            } catch (err) {
                 console.error("Question submission failed:");
            }

        }


    } catch (error) {
        console.error("API request failed:", error);
    }

    return {
        success: true,
        message: "Question added successfully",
    };
}
