"use client";

import { useEffect, useState } from "react";
import StarRating from "@/components/star_ratings";
import Link from "next/link";
import styles from "../person/person.module.css";

import type {
  Person,
  Category,
  EvaluationUser,
} from "@/components/star_ratings";

interface PersonRating {
  evaluatorId: number;
  personId: number;
  questionId: number;
  rating: number;
}

interface Question {
  question_id: number;
  description: string;
}

interface Categories {
  category_id: number;
  name: string;
  questions: Question[];
}

const RatingForm = () => {
  const [statusMessage, setStatusMessage] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

  const [selectedPersonId, setSelectedPersonId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [personRatings, setPersonRatings] = useState<PersonRating[]>([]);
  const [persons, setPersons] = useState<Person[]>([]);

  const [categories, setCategories] = useState<Categories[]>([]);

  const [evaluator, setEvaluator] = useState<EvaluationUser>({
    name: "",
    email: "",
    id: 0,
  });
  const [isValidated, setIsValidated] = useState(false);

  useEffect(() => {
    const loadPersons = async () => {
      try {
        const response = await fetch("/api/person");
        if (!response.ok) {
          throw new Error("Failed to load persons");
        }
        const data: Person[] = await response.json();
        setPersons(data);
      } catch (error) {
        console.error("Error loading persons:", error);
      } finally {
        setLoading(false);
      }
    };

    loadPersons();
  }, []);

  // Find selected person
  const selectedPerson = persons.find((p) => p.person_id === selectedPersonId);

  // Find person's category
  const selectedCategory = categories.find(
    (c) => c.category_id === selectedPerson?.category_id,
  );

  // Get existing rating for a question
  const getRating = (questionId: number) => {
    return (
      personRatings.find(
        (r) => r.personId === selectedPersonId && r.questionId === questionId,
      )?.rating ?? 0
    );
  };

  const addRatingsToDatabase = async () => {
    try {
      const response = await fetch("/api/addratings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          personRatings,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error);
        return;
      }

      alert("Ratings saved successfully");
    } catch (error) {
      console.error("Error saving ratings:", error);
      alert("Failed to save ratings. Please try again.");
    }
  };

  const validateEvaluator = async () => {
    setStatusMessage(null);

    const name = evaluator.name.trim();
    const email = evaluator.email.trim().toLowerCase();
    const validName = name.length > 0;
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!validName || !validEmail) {
      setStatusMessage({
        type: "error",
        text: "Please enter a valid name and email address.",
      });
      return;
    }

    try {
      const response = await fetch("/api/ratings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          personId: selectedPersonId,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Unable to validate evaluator.");
      }

      // const data = await response.json();

      setEvaluator({
        id: data.evaluator.evaluator_id,
        name: data.evaluator.name,
        email: data.evaluator.email,
      });
      setIsValidated(true);

      const categorisResponse = await fetch(`/api/categories`);

      const result = await categorisResponse.json();

      setCategories(result.data ?? []);

      // console.log("Evaluator information:", data);
    } catch (error) {
      setStatusMessage({
        type: "error",
        text:
          error instanceof Error
            ? error.message
            : "You have already rated this person",
      });
    }
  };

  // Add or update rating
  const updateRating = (questionId: number, rating: number) => {
    if (selectedPersonId === null) return;
    setPersonRatings((prev) => {
      const existingIndex = prev.findIndex(
        (r) => r.personId === selectedPersonId && r.questionId === questionId,
      );

      if (existingIndex !== -1) {
        return prev.map((item, index) =>
          index === existingIndex ? { ...item, rating } : item,
        );
      }
      return [
        ...prev,
        {
          evaluatorId: evaluator.id,
          personId: selectedPersonId,
          questionId,
          rating,
        },
      ];
    });
  };

  return (
    <div className={styles.wrapper}>
      <h2>Rate A Person</h2>

      {/* Evaluator Details: Always visible, locked once validated */}
      <fieldset
        disabled={isValidated}
        className="evaluator-details"
        style={{ border: "none", padding: 0, margin: 0 }}
      >
        <div>
          <label className={styles.label}>Your Name</label>
          <input
            type="text"
            value={evaluator.name}
            onChange={(e) =>
              setEvaluator({
                ...evaluator,
                name: e.target.value,
              })
            }
            placeholder="Enter your name"
            className={styles.input}
          />
        </div>

        <div>
          <label className={styles.label}>Email Address</label>
          <input
            type="email"
            value={evaluator.email}
            onChange={(e) =>
              setEvaluator({
                ...evaluator,
                email: e.target.value,
              })
            }
            placeholder="Enter your email"
            className={styles.input}
          />
        </div>

        <div>
          <label className={styles.label}>Select Person</label>
          <select
            value={selectedPersonId ?? ""}
            onChange={(e) => setSelectedPersonId(Number(e.target.value))}
            className={styles.select}
          >
            <option value="">-- Select A Person --</option>
            {persons.map((person) => (
              <option key={person.person_id} value={person.person_id}>
                {person.name}
              </option>
            ))}
          </select>
        </div>

        {statusMessage && (
          <div
            role="alert"
            className={
              statusMessage.type === "error"
                ? styles.errorBanner
                : styles.successBanner
            }
          >
            {statusMessage.text}
          </div>
        )}

        {!isValidated && (
          <div>
            <button
              type="button"
              onClick={validateEvaluator}
              className="btn btn-info"
            >
              Confirm
            </button>
            <Link href="/person/view" className="btn btn-info">
              View Ratings
            </Link>
          </div>
        )}
      </fieldset>

      {/* Rating Section: Appears underneath once validated */}
      {isValidated && (
        <>
          {selectedPerson && selectedCategory && (
            <>
              <h4>Category: {selectedCategory.name}</h4>

              {selectedCategory.questions.map((question) => (
                <div key={question.question_id} className="rating-question">
                  <label>Question: {question.description}</label>
                  <div style={{ marginTop: "10px", marginBottom: "10px" }}>
                    <StarRating
                      value={getRating(question.question_id)}
                      onChange={(rating) =>
                        updateRating(question.question_id, rating)
                      }
                    />
                  </div>
                </div>
              ))}
            </>
          )}
        </>
      )}
      <pre>{JSON.stringify(personRatings, null, 2)}</pre>
      <button
        type="button"
        onClick={addRatingsToDatabase}
        className="btn btn-info"
      >
        Save My Ratings
      </button>
    </div>
  );
};

export default RatingForm;
