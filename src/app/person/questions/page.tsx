// // app/contact/page.tsx
"use client";

import useCategories from "@/app/hooks/useCategories";
import styles from "../person.module.css";
import { useActionState, useState, useEffect } from "react";

import {
  questionAction,
  type ActionResponse,
} from "@/app/Actions/questionAction";
import { set } from "zod";

interface Category {
  category_id: number;
  name: string;
}

interface Question {
  question_id: number;
  category_id: number;
  description: string;
}

const initialState: ActionResponse = {
  success: false,
};

export default function AddQuestions() {
  const [state, formAction, isPending] = useActionState(
    questionAction,
    initialState,
  );
  const { categories, loading, error } = useCategories();
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [question, setQuestion] = useState<string>("");
  const [questions, setQuestions] = useState<Question[]>([]);
  // handling buttons
  const [isEditing, setIsEditing] = useState<boolean>(false);

  const handleIsEditing = async () => {
    setIsEditing(true);

    try {
      const response = await fetch(
        "/api/questions?category=" + selectedCategory,
      );
      if (!response.ok) {
        throw new Error("Failed to fetch questions");
      }
      const result = await response.json();
      setQuestions(result);
    } catch (err) {
      alert(
        "Error fetching questions: " +
          (err instanceof Error ? err.message : "Something went wrong"),
      );
    }
  };

  function handleClientSubmit(e: React.FormEvent<HTMLFormElement>) {
    if (!selectedCategory || !question.trim()) {
      e.preventDefault();
      alert("Please select a category and enter a question.");
      return;
    }
  }

  const handleEditQuestion = (questionId: number, description: string) => {
    setIsEditing(false);
    setQuestion(description);
    setSelectedCategory(
      questions.find((q) => q.question_id === questionId)?.category_id || null,
    );
    console.log("Editing question:", questionId);
  };

  return (
    <div style={{ width: "50%" }}>
      <h4>Add Question</h4>
      <form
        action={formAction}
        onSubmit={handleClientSubmit}
        className={styles.form}
      >
        <label>Select Category</label>
        <select
          name="category_id"
          value={selectedCategory ?? ""}
          className={styles.select}
          onChange={(e) =>
            setSelectedCategory(e.target.value ? Number(e.target.value) : null)
          }
        >
          <option value="">-- Select Category --</option>

          {categories.map((cat) => (
            <option key={cat.category_id} value={cat.category_id}>
              {cat.name}
            </option>
          ))}
        </select>
        {!isEditing && (
          <div>
            <label>Question</label>
            <input
              type="text"
              name="description"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className={styles.input}
            />
          </div>
        )}

        <div>
          <button type="submit" disabled={isPending} className="btn btn-info">
            {isPending ? "Adding ..." : "Add Question"}
          </button>
          <button
            type="button"
            disabled={!isEditing}
            className="btn btn-info"
            onClick={() => {
              setSelectedCategory(null);
              setQuestion("");
            }}
          >
            Add another question
          </button>

          <button
            type="button"
            disabled={isPending}
            className="btn btn-info"
            onClick={handleIsEditing}
          >
            View Questions
          </button>
          <button
            type="button"
            disabled={!isEditing}
            className="btn btn-info"
            onClick={handleIsEditing}
          >
            Update Question
          </button>
        </div>
      </form>

      {isEditing && (
        <div>
          <h4>Questions for Selected Category</h4>

          {questions.length === 0 ? (
            <p>No questions found for this category.</p>
          ) : (
            <ul>
              {questions.map((q) => (
                <li key={q.question_id} className={styles.questionItem}>
                  <span>{q.description}</span>

                  <button
                    type="button"
                    onClick={() =>
                      handleEditQuestion(q.question_id, q.description)
                    }
                    className={styles.editBtn}
                  >
                    Edit
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
