// // app/contact/page.tsx
"use client";

import styles from "./person.module.css";
import { useActionState, useState, useEffect } from "react";

import { personAction, type ActionResponse } from "@/app/Actions/personAction";
import { personSchema, PersonFormData } from "../../../lib/validations/person.schema";
// import { Phone, Mail, MapPin } from 'lucide-react';
// import { Turnstile } from '@marsidev/react-turnstile';

type FieldName = keyof PersonFormData;

interface Category {
  category_id: number;
  name: string;
}

const initialState: ActionResponse = {
  success: false,
};

export default function PersonPage() {
  const [state, formAction, isPending] = useActionState(personAction, initialState);
  const [selectedCategry, setSelectedCategry] = useState<number | null>(null);
  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  // const [captchaToken, setCaptchaToken] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`/api/categories`);

        const result = await response.json();

        setCategories(result.data ?? []);
      } catch (error) {
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  function handleClientSubmit(e: React.FormEvent<HTMLFormElement>) {
    // if (!captchaToken) {
    //   alert("Please complete the security check!");
    //   return;
    // }

    const formData = new FormData(e.currentTarget);
    const rawData = {
      firstName: formData.get("firstName"),
      lastName: formData.get("lastName"),
      categoryId: selectedCategry,
      profile: formData.get("profile"),
      image_url: formData.get("image_url"),
    };

    // Client-side pre-check with Zod
    const validation = personSchema.safeParse(rawData);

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
      <h4>Add Person</h4>
      <form action={formAction} onSubmit={handleClientSubmit} className={styles.form}>
        {/* Top row: 3 columns */}
        <div className={styles.topRow1}>
          <div>
            <label htmlFor="firstName" className={styles.label}>
              First Name
            </label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              placeholder="Jane"
              onChange={() => handleInputChange("firstName")}
              className={`${styles.input} ${activeErrors.firstName ? styles.inputError : ""}`}
            />
            {activeErrors.firstName && <span className={styles.errorText}>{activeErrors.firstName}</span>}
          </div>

          <div>
            <label htmlFor="lastName" className={styles.label}>
              Last Name
            </label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              placeholder="Doe"
              onChange={() => handleInputChange("lastName")}
              className={`${styles.input} ${activeErrors.lastName ? styles.inputError : ""}`}
            />
            {activeErrors.lastName && <span className={styles.errorText}>{activeErrors.lastName}</span>}
          </div>
        </div>

        <div>
          <label htmlFor="image_url" className={styles.label}>
            Image URL
          </label>
          <input
            id="image_url"
            name="image_url"
            type="text"
            placeholder="xyz.jpg"
            onChange={() => handleInputChange("image_url")}
            className={`${styles.input} ${activeErrors.image_url ? styles.inputError : ""}`}
          />
          {activeErrors.image_url && <span className={styles.errorText}>{activeErrors.image_url}</span>}
        </div>

        {/* Full width: Message */}
        <div>
          <label htmlFor="profile" className={styles.label}>
            Profile
          </label>
          <textarea
            id="profile"
            name="profile"
            rows={6}
            placeholder="Write your message here..."
            onChange={() => handleInputChange("profile")}
            className={`${styles.textarea} ${activeErrors.profile ? styles.inputError : ""}`}
          />
          {activeErrors.profile && <span className={styles.errorText}>{activeErrors.profile}</span>}
        </div>

        <label>Select Category</label>
        <select
          name="categoryId"
          value={selectedCategry ?? ""}
          className={styles.select}
          onChange={(e) => setSelectedCategry(Number(e.target.value))}
        >
          <option value="">-- Select Category --</option>

          {categories.map((cat) => (
            <option key={cat.category_id} value={cat.category_id}>
              {cat.name}
            </option>
          ))}
        </select>
        {activeErrors.categoryId && <span className={styles.errorText}>{activeErrors.categoryId}</span>}

        {/* Top-level server error banner if sending failed */}
        {state.message && !state.success && <div className={styles.serverError}>{state.message}</div>}

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            disabled={isPending}
            className={`${styles.submitBtn} ${isPending ? styles.submitBtnDisabled : ""}`}
          >
            {isPending ? "Adding Person..." : "Add Person"}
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
