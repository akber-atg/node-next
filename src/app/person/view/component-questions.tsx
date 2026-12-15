"use client";

import { useState } from "react";
import "./component-questions.css";

export interface Question {
  question_id: number;
  description: string;
}

interface QuestionsProps {
  questions: Question[];
}

export default function Questions({ questions }: QuestionsProps) {
  const [showQuestions, setShowQuestions] = useState(true);

  return (
    <fieldset className="category-questions legend-section-border">
      <legend>
        <span>Questions ({questions.length})</span>

        <button
          type="button"
          onClick={() => setShowQuestions((prev) => !prev)}
          className="toggle-btn"
          aria-expanded={showQuestions}
          aria-label={showQuestions ? "Collapse questions" : "Expand questions"}
        >
          {showQuestions ? "−" : "+"}
        </button>
      </legend>

      {showQuestions && (
        // <div className="questions-list">
        <ol className="myList">
          {questions.map((question) => (
            <li key={question.question_id}>{question.description}</li>
          ))}
        </ol>
        // </div>
      )}
    </fieldset>
  );
}
