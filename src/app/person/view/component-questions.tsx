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
  const [showQuestions, setShowQuestions] = useState(false);

  return (
    <fieldset className="category-questions">
      <legend className="section-legend">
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
        <div className="questions-list">
          {questions.length === 0 ? (
            <p className="empty-text">No questions available.</p>
          ) : (
            questions.map((question) => (
              <p key={question.question_id}>{question.description}</p>
            ))
          )}
        </div>
      )}
    </fieldset>
  );
}
