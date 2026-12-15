// // app/contact/page.tsx
"use client";

import useCategories from "@/app/hooks/useCategories";
import styles from "../person.module.css";
import { useActionState, useState, useEffect } from "react";

import { questionAction, type ActionResponse } from "@/app/Actions/questionAction";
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

type ActionMode = "add" | "edit";

const initialState: ActionResponse = {
  success: false,
};

export default function AddQuestions() {
  const [state, formAction, isPending] = useActionState(questionAction, initialState);
  const { categories, loading, error } = useCategories();
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [description, setDescription] = useState<string>("");
  const [selectedQuestionId, setSelectedQuestionId] = useState<number | null>(null);
  const [mode, setMode] = useState<ActionMode>("add");

  const [questions, setQuestions] = useState<Question[]>([]);
  // handling buttons
  const [isEditing, setIsEditing] = useState<boolean>(false);

  const handleviewQuestions = async () => {
    setIsEditing(true);

    try {
      const response = await fetch("/api/questions?category=" + selectedCategory);
      if (!response.ok) {
        throw new Error("Failed to fetch questions");
      }
      const result = await response.json();
      setQuestions(result);
    } catch (err) {
      alert("Error fetching questions: " + (err instanceof Error ? err.message : "Something went wrong"));
    }
  };

  // const handleUpdateQuestion = async () => {
  //   if (!selectedCategory || !description.trim()) {
  //     alert("Please select a category and enter a question.");
  //     return;
  //   }

  //   try {
  //     const response = await fetch("/api/questions", {
  //       method: "PUT",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({
  //         question_id: selectedQuestionId,
  //         description: description,
  //       }),
  //     });

  //     if (!response.ok) {
  //       throw new Error("Failed to update question");
  //     }

  //     const result = await response.json();
  //     console.log("Question updated:", result);
  //   } catch (err) {
  //     alert("Error updating question: " + (err instanceof Error ? err.message : "Something went wrong"));
  //   }
  // };

  const handleIsEditing = (mode: ActionMode) => {
    setMode(mode);
  };

  function handleClientSubmit(e: React.FormEvent<HTMLFormElement>) {
    if (!selectedCategory || !description.trim()) {
      e.preventDefault();
      alert("Please select a category and enter a question.");
      return;
    }
  }

  const handleEditQuestion = (questionId: number, description: string) => {
    setIsEditing(true);
    setDescription(description);
    setSelectedQuestionId(questionId);
  };

  return (
    <div>
      <h4>Add Question</h4>
      <form action={formAction} onSubmit={handleClientSubmit} className={styles.form}>
         <input type="hidden" name="mode" value={mode} />
          <input type="hidden" name="question_id" value={selectedQuestionId ?? ""} />

        <label>Select Category</label>
        <select
          name="category_id"
          value={selectedCategory ?? ""}
          className={styles.select}
          onChange={(e) => setSelectedCategory(e.target.value ? Number(e.target.value) : null)}
        >
          <option value="">-- Select Category --</option>

          {categories.map((cat) => (
            <option key={cat.category_id} value={cat.category_id}>
              {cat.name}
            </option>
          ))}
        </select>

        {/* {!isEditing && ( */}
        <div>
          <label>Question</label>
          <input
            type="text"
            name="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={styles.input}
          />
        </div>
        {/* )} */}

        <div>
          <button type="button" className="btn btn-info" onClick={() => handleIsEditing("add")}>
            Add
          </button>

          <button
            type="button"
            className="btn btn-info"
            onClick={handleviewQuestions}
          >
            View Questions
          </button>
          <button
            type="submit"
            className="btn btn-info"
          >
            Save
          </button>
        </div>
      </form>

      {isEditing && (
        <div>
          {questions.length === 0 ? (
            <p>No questions found for this category.</p>
          ) : (
            <ul>
              {questions.map((q) => (
                <li key={q.question_id} className={styles.questionItem}>
                  <span>{q.description}</span>

                  <button
                    type="button"
                    onClick={() => {setSelectedQuestionId(q.question_id);
                                    setDescription(q.description);
                                    handleIsEditing("edit")}}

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
