"use client";

import { useState } from "react";
import StarRating from "../../../components/star_ratings";

import "./component-rating-details.css";

export interface PersonRating {
  rating_id: number;
  evaluator_id: number;
  person_id: number;
  question_id: number;
  rating: number;
  created_date: string;
}

interface Question {
  question_id: number;
  description: string;
}
interface evaluator {
  evaluator_id: number;
  name: string;
  email: string;
}

interface RatingDetailsProps {
  evaluator: evaluator | null;
  personRatings: PersonRating[];
  selectedEvaluatorId: number | null;
  questions: Question[];
}

export default function RatingDetails({
  evaluator,
  personRatings,
  selectedEvaluatorId,
  questions,
}: RatingDetailsProps) {
  const [showDetails, setShowDetails] = useState(false);

  // if (selectedEvaluatorId != null) {
  //   setShowDetails(true);
  // }

  const evaluatorRatings = personRatings.filter(
    (item) => item.evaluator_id === selectedEvaluatorId,
  );

  return (
    <fieldset className="rating-details-box legend-section-border">
      <legend>
        <span>Evaluator Details</span>

        {/* <button
          type="button"
          onClick={() => setShowDetails((prev) => !prev)}
          className="toggle-btn"
          aria-expanded={showDetails}
          aria-label={
            showDetails ? "Collapse rating details" : "Expand rating details"
          }
        >
          {showDetails ? "−" : "+"}
        </button> */}
      </legend>

      {selectedEvaluatorId ? (
        <div className="rating-details-list">
          <div className="evaluatorSummary">
            <div className="summaryRow">
              <span className="summaryLabel">Name:</span>
              <span className="summaryValue">{evaluator?.name}</span>
            </div>

            <div className="summaryRow">
              <span className="summaryLabel">Email:</span>
              <span className="summaryValue">*********</span>
            </div>

            <div className="summaryRow">
              <span className="summaryLabel">Comments:</span>
              <span className="summaryValue">********</span>
            </div>
          </div>

          {evaluatorRatings.length === 0 ? (
            <p className="empty-text">No rating details available.</p>
          ) : (
            // <span>Evaluator</span>Akber Ali

            evaluatorRatings.map((item) => {
              const question = questions.find(
                (q) => q.question_id === item.question_id,
              );

              return (
                <div key={item.rating_id} className="rating-detail-row">
                  <p className="rating-question-text">
                    {question
                      ? question.description
                      : `Question #${item.question_id}`}
                  </p>
                  <span className="rating-stars">
                    <StarRating value={item.rating} readOnly={true} size={20} />
                  </span>
                </div>
              );
            })
          )}
        </div>
      ) : (
        <p className="emptyMessage">Choose category and a person </p>
      )}
    </fieldset>
  );
}
