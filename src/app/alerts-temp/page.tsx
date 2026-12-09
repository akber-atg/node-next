// // app/contact/page.tsx
"use client";

import styles from "./alerts.module.css";
import { useActionState, useState } from "react";

import { alertAction, type ActionResponse } from "../Actions/alertAction";
import { alertSchema, AlertFormData } from "../../lib/validations/alert.schema";

type FieldName = keyof AlertFormData;

interface Category {
  id: number;
  name: string;
}

const catogries: Category[] = [
  {
    id: 1,
    name: "Soccer",
  },
  {
    id: 2,
    name: "Hockey",
  },
  {
    id: 3,
    name: "Cricket",
  },
  {
    id: 4,
    name: "Wrestling",
  },
];

const initialState: ActionResponse = {
  success: false,
};

export default function alert() {
  const [state, formAction, isPending] = useActionState(alertAction, initialState);
  const [selectedCategry, setSelectedCategry] = useState<string>("Soccer");
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});

  // const [captchaToken, setCaptchaToken] = useState("");

  function handleClientSubmit(e: React.FormEvent<HTMLFormElement>) {
    // if (!captchaToken) {
    //   alert("Please complete the security check!");
    //   return;
    // }
    const formData = new FormData(e.currentTarget);
    const rawData = {
      startingDate: formData.get("startingDate"),
      endingDate: formData.get("endingDate"),
      title: formData.get("title"),
      details: formData.get("details"),
      categoryId: selectedCategry,
      url: "abc"

    };

    // Client-side pre-check with Zod
    const validation = alertSchema.safeParse(rawData);

    if (!validation.success) {
      e.preventDefault(); // Stop network request
      const errors: Record<string, string> = {};
      for (const issue of validation.error.issues) {
        const field = issue.path[0] as string;
        if (!errors[field]) {
          errors[field] = issue.message;
        }
      }
      setClientErrors(errors);
    } else {
      setClientErrors({});
    }
  }

  function handleInputChange(fieldName: FieldName) {
    if (clientErrors[fieldName]) {
      setClientErrors((prev) => {
        const next = { ...prev };
        delete next[fieldName];
        return next;
      });
    }
  }

  // Merge client errors with any returned by the server
  const activeErrors = { ...clientErrors, ...state.errors };
  return (
    <div className={styles.wrapper}>
      <form action={formAction} onSubmit={handleClientSubmit} className={styles.form}>
        {/* Top row: 3 columns */}
        <div className={styles.topRow}>
          <div>
            <label htmlFor="startingDate" className={styles.label}>
              Starting Date
            </label>
            <input
              id="startingDate"
              name="startingDate"
              type="date"
              placeholder="Jane Doe"
              onChange={() => handleInputChange("startingDate")}
              className={`${styles.input} ${activeErrors.startingDate ? styles.inputError : ""}`}
            />
            {activeErrors.startingDate && <span className={styles.errorText}>{activeErrors.startingDate}</span>}
          </div>

          <div>
            <label htmlFor="endingDate" className={styles.label}>
              Ending Date
            </label>
            <input
              id="endingDate"
              name="endingDate"
              type="date"
              placeholder="Jane Doe"
              onChange={() => handleInputChange("endingDate")}
              className={`${styles.input} ${activeErrors.endingDate ? styles.inputError : ""}`}
            />
            {activeErrors.endingDate && <span className={styles.errorText}>{activeErrors.endingDate}</span>}
          </div>
        </div>

        {/* Full width: Message */}
        <div>
          <label htmlFor="title" className={styles.label}>
            Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            placeholder="Enter title here..."
            onChange={() => handleInputChange("title")}
            className={`${styles.input} ${activeErrors.title ? styles.inputError : ""}`}
          />
          {activeErrors.title && <span className={styles.errorText}>{activeErrors.title}</span>}
        </div>

        <div>
          <label htmlFor="details" className={styles.label}>
            Details
          </label>
          <textarea
            id="details"
            name="details"
            rows={6}
            placeholder="Enter details here..."
            className={`${styles.textarea} ${activeErrors.details ? styles.inputError : ""}`}
          />
          {activeErrors.details && <span className={styles.errorText}>{activeErrors.details}</span>}
        </div>

        <div>
          <label htmlFor="Url" className={styles.label}>
            URL
          </label>
          <input
            id="url"
            name="url"
            placeholder="Enter URL here..."
            className={`${styles.input} ${activeErrors.url ? styles.inputError : ""}`}
          />

        </div>

        <label>Select Category</label>

        <select 
          name="categoryId" 
          value={selectedCategry} 
          onChange={(e) => setSelectedCategry(e.target.selectedOptions[0].text)}>
            {catogries.map((cat) => (
            <option key={cat.id} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>

        {/* Top-level server error banner if sending failed */}
        {state.message && !state.success && <div className={styles.serverError}>{state.message}</div>}

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            disabled={isPending}
            className={`${styles.submitBtn} ${isPending ? styles.submitBtnDisabled : ""}`}
          >
            {isPending ? "Adding Alert..." : "Add Alert"}
          </button>
        </div>

        {/* <input type="hidden" name="cloudflareToken" value={captchaToken} />
        <Turnstile
          siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || ""}
          onSuccess={(token) => setCaptchaToken(token)}
        /> */}
      </form>

      {state?.message && <p>{state.message}</p>}
    </div>
  );
}
