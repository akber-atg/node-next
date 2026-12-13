// // app/contact/page.tsx
"use client";

import styles from "../person.module.css";
import { useActionState, useState, useEffect } from "react";

import {
  personEditAction,
  type ActionResponse,
} from "@/app/Actions/personEditAction";

import {
  personEditSchema,
  PersonEditFormData,
} from "@/lib/validations/person-edit.schema";

// import { Turnstile } from '@marsidev/react-turnstile';

type FieldName = keyof PersonEditFormData;

interface Category {
  category_id: number;
  name: string;
}

interface Person {
  person_id: number;
  name: string;
  profile: string;
  image_url?: string;
}

const initialState: ActionResponse = {
  success: false,
};

export default function EditPersonPage() {
  const [state, formAction, isPending] = useActionState(
    personEditAction,
    initialState,
  );
  const [selectedCategry, setSelectedCategry] = useState<number | null>(null);
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);

  const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<Category[]>([]);
  const [persons, setPersons] = useState<Person[]>([]);

  // const [captchaToken, setCaptchaToken] = useState("");

  // get categories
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

  const handleCategorySelect = async (categoryId: number | null) => {
    try {
      if (categoryId === null) {
        setSelectedPerson(null);
        return;
      }
      setSelectedCategry(categoryId);
      const response = await fetch(`/api/person/?categoryId=${categoryId}`);

      if (!response.ok) {
        throw new Error("Failed to fetch categories");
      }

      const result = await response.json();

      setPersons(result ?? null);
      setSelectedPerson(null);
    } catch (error) {
      console.error("Error fetching evaluator details:", error);
    }
  };

  const handlePersonSelect = async (personId: number | null) => {
    if (personId === null) {
      setSelectedPerson(null);
      return;
    }
    const foundPerson = persons.find((p) => p.person_id === personId) ?? null;
    setSelectedPerson(foundPerson);
  };

  function handleClientSubmit(e: React.FormEvent<HTMLFormElement>) {
    // if (!captchaToken) {
    //   alert("Please complete the security check!");
    //   return;
    // }

    const formData = new FormData(e.currentTarget);
    const rawData = {
      personId: selectedPerson?.person_id,
      profile: formData.get("profile") ?? "",
      imageUrl: formData.get("imageUrl") ?? "",
    };

    // Client-side pre-check with Zod
    const validation = personEditSchema.safeParse(rawData);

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
      setSelectedPerson(null);
    }
  }

  function handleInputChange(fieldName: FieldName, value?: string) {
    if (value !== undefined) {
      const dbField = fieldName === "imageUrl" ? "image_url" : fieldName;
      setSelectedPerson((prev) =>
        prev ? { ...prev, [dbField]: value } : prev,
      );
    }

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
      <h4>Edit Person</h4>
      <form
        action={formAction}
        onSubmit={handleClientSubmit}
        className={styles.form}
      >
        <label>Select Category</label>
        <select
          name="categoryId"
          value={selectedCategry ?? ""}
          className={styles.select}
          onChange={(e) =>
            handleCategorySelect(e.target.value ? Number(e.target.value) : null)
          }
        >
          <option value="">-- Select Category --</option>

          {categories.map((cat) => (
            <option key={cat.category_id} value={cat.category_id}>
              {cat.name}
            </option>
          ))}
        </select>
        {activeErrors.categoryId && (
          <span className={styles.errorText}>{activeErrors.categoryId}</span>
        )}

        <label>Select Person</label>
        <select
          name="personId"
          value={selectedPerson?.person_id ?? ""}
          className={styles.select}
          onChange={(e) =>
            handlePersonSelect(e.target.value ? Number(e.target.value) : null)
          }
        >
          <option value="">-- Select Person --</option>

          {persons.map((person) => (
            <option key={person.person_id} value={person.person_id}>
              {person.name}
            </option>
          ))}
        </select>
        {activeErrors.personId && (
          <span className={styles.errorText}>{activeErrors.personId}</span>
        )}

        <div>
          <label htmlFor="profile" className={styles.label}>
            Profile
          </label>
          <textarea
            id="profile"
            name="profile"
            rows={10}
            value={selectedPerson?.profile ?? ""}
            onChange={(e) => handleInputChange("profile", e.target.value)}
            className={`${styles.textarea} ${activeErrors.profile ? styles.inputError : ""}`}
          />
          {activeErrors.profile && (
            <span className={styles.errorText}>{activeErrors.profile}</span>
          )}
        </div>
        <div>
          <label htmlFor="lastName" className={styles.label}>
            Image Url
          </label>
          <input
            id="imageUrl"
            name="imageUrl"
            type="text"
            value={selectedPerson?.image_url ?? ""}
            onChange={(e) => handleInputChange("imageUrl", e.target.value)}
            className={`${styles.input} ${activeErrors.imageUrl ? styles.inputError : ""}`}
          />
          {activeErrors.firstName && (
            <span className={styles.errorText}>{activeErrors.imageUrl}</span>
          )}
        </div>

        {/* Top-level server error banner if sending failed */}
        {state.message && !state.success && (
          <div className={styles.serverError}>{state.message}</div>
        )}

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            disabled={isPending}
            className={`${styles.submitBtn} ${isPending ? styles.submitBtnDisabled : ""}`}
          >
            {isPending ? "Updating ..." : "Update Person"}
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
