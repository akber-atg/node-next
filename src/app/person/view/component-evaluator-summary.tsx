"use client";

import { User } from "lucide-react";
import StarRating from "../../../components/star_ratings"; // adjust import path to your StarRating component

export interface EvaluatorSummaryItem {
  evaluator_id: number;
  totalRating: number;
  totalQuestions: number;
}

interface EvaluatorSummaryTableProps {
  evaluatorSummary: EvaluatorSummaryItem[];
  onSelectEvaluator: (evaluatorId: number) => void;
}

export default function EvaluatorSummaryTable({
  evaluatorSummary,
  onSelectEvaluator,
}: EvaluatorSummaryTableProps) {
  // if (evaluatorSummary.length === 0) {
  //   return;
  // }

  return (
    <>
      {evaluatorSummary.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Evaluator</th>
              <th>Total Rating</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {evaluatorSummary.map((evaluator) => (
              <tr key={evaluator.evaluator_id}>
                <td>
                  <User size={22} strokeWidth={1.5} />
                </td>
                <td>
                  <StarRating
                    value={evaluator.totalRating}
                    readOnly={true}
                    size={20}
                  />
                </td>
                <td>
                  <button
                    type="button"
                    className="btn btn-success"
                    onClick={() => {
                      onSelectEvaluator(evaluator.evaluator_id);
                    }}
                  >
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="emptyMessage">Choose category and a person </p>
      )}
    </>
  );
}
