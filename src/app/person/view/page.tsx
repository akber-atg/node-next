// // app/contact/page.tsx
"use client";

import CategoriesRadio from "@/components/categoriesRadioBtns";
import styles from "../person.module.css";
import { useEffect, useState, useMemo } from "react";
import StarRating from "@/components/star_ratings";
import { User } from "lucide-react";
import router from "@/server/routes/api";
import { useRouter } from "next/navigation";
interface Question {
  question_id: number;
  description: string;
}

interface Categories {
  category_id: number;
  name: string;
  questions: Question[];
}

interface Person {
  person_id: number;
  name: string;
  profile: string;
}

interface personRating {
  rating_id: number;
  evaluator_id: number;
  person_id: number;
  question_id: number;
  rating: number;
  created_date: string;
}

interface evaluator {
  evaluator_id: number;
  name: string;
  email: string;
}

export default function ViewPersonRating() {
  const [alertData, setAlertData] = useState<Categories[]>([]);
  const [persons, setPersons] = useState<Person[]>([]);
  const [evaluators, setEvaluators] = useState<evaluator | null>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
  const [hoveredRatingId, setHoveredRatingId] = useState<number | null>(null);
  const [selectedPersonId, setSelectedPersonId] = useState<number | null>(null);
  const [selectedEvaluatorId, setSelectedEvaluatorId] = useState<number | null>(null);
  const [personRatings, setPersonRatings] = useState<personRating[]>([]);
  const [ratingLoading, setRatingLoading] = useState(false);
  const [showSection, setShowSection] = useState(false);

  const [showQuestions, setShowQuestions] = useState(true);

  const [loading, setLoading] = useState(true);

  const selectedQuestions = alertData
    .filter((category) => category.category_id === selectedCategoryId)
    .flatMap((category) => category.questions);

  const router = useRouter();

  const selectedPerson = persons.find((p) => p.person_id === selectedPersonId);

  const ratingSummary = useMemo(() => {
    return Object.values(
      personRatings.reduce(
        (acc, item) => {
          if (!acc[item.evaluator_id]) {
            acc[item.evaluator_id] = {
              totalRating: 0,
              totalQuestions: 0,
            };
          }

          acc[item.evaluator_id].totalRating += Number(item.rating) || 0;
          acc[item.evaluator_id].totalQuestions += 1;

          return acc;
        },
        {} as Record<number, { totalRating: number; totalQuestions: number }>,
      ),
    );
  }, [personRatings]);

  const totalEvaluators = ratingSummary.length;

  const overallRating =
    totalEvaluators > 0
      ? ratingSummary.reduce((sum, evaluator) => sum + evaluator.totalRating / evaluator.totalQuestions, 0) /
        totalEvaluators
      : 0;

  const evaluatorSummary = useMemo(() => {
    return Object.values(
      personRatings.reduce(
        (acc, item) => {
          if (!acc[item.evaluator_id]) {
            acc[item.evaluator_id] = {
              evaluator_id: item.evaluator_id,
              totalRating: 0,
              totalQuestions: 0,
            };
          }

          acc[item.evaluator_id].totalRating += Number(item.rating) || 0;
          acc[item.evaluator_id].totalQuestions += 1;

          return acc;
        },
        {} as Record<
          number,
          {
            evaluator_id: number;
            totalRating: number;
            totalQuestions: number;
          }
        >,
      ),
    );
  }, [personRatings]);

  // Get Categories
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`/api/categories`);

        const result = await response.json();

        setAlertData(result.data ?? []);
      } catch (error) {
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // get people in selected category
  useEffect(() => {
    setShowSection(false);
    if (selectedCategoryId === null) return;

    const fetchPersons = async () => {
      try {
        const response = await fetch(`/api/person?categoryId=${selectedCategoryId}`);

        if (!response.ok) {
          throw new Error("Failed to fetch persons");
        }

        const result = await response.json();

        setPersons(result ?? []);
      } catch (error) {
        console.error(error);
      }
    };

    fetchPersons();
  }, [selectedCategoryId]);

  // Get Ratings for selected person
  const fetchPersonRatings = async (personId: number) => {
    try {
      setRatingLoading(true);

      const response = await fetch(`/api/ratings/?person_id=${personId}`);

      if (!response.ok) {
        throw new Error("Failed to fetch person ratings");
      }

      setShowSection(true);
      const result = await response.json();

      setPersonRatings(result.data ?? []);
    } catch (error) {
      console.error("Error fetching ratings:", error);
      setPersonRatings([]);
    } finally {
      setRatingLoading(false);
    }
  };

  // Get Evaluator Details
  const handleEvaluatorClick = async (evaluatorId: number) => {
    try {
      const response = await fetch(`/api/evaluator/?evaluator_id=${evaluatorId}`);

      if (!response.ok) {
        throw new Error("Failed to fetch evaluator details");
      }

      const result = await response.json();

      setEvaluators(result[0] ?? null);
    } catch (error) {
      console.error("Error fetching evaluator details:", error);
      setEvaluators(null);
    }
  };

  return (
    <div>
      <h1>View Person Rating</h1>
      {loading ? (
        <p>Loading categories...</p>
      ) : alertData.length > 0 ? (
        <CategoriesRadio
          categories={alertData}
          onChange={(id) => {
            setSelectedCategoryId(id);
          }}
        />
      ) : (
        <p>No alerts available.</p>
      )}
      <div className={styles["category-questions"]}>
        <div className={styles["section-header"]}>
          <h2>Questions({selectedQuestions.length})</h2>

          <button
            type="button"
            onClick={() => setShowQuestions((prev) => !prev)}
            className={styles["toggle-btn"]}
            aria-expanded={showQuestions}
            aria-label={showQuestions ? "Collapse questions" : "Expand questions"}
          >
            {showQuestions ? "−" : "+"}
          </button>
        </div>

        {showQuestions && (
          <div>
            {selectedQuestions.map((question) => (
              <p key={question.question_id}>{question.description}</p>
            ))}
          </div>
        )}
      </div>

      {/* Show  Persons in selected category */}

      <div className={styles["persons-list"]}>
        <h2>Persons</h2>

        {persons.length > 0 ? (
          <>
            <select
              value={selectedPersonId ?? ""}
              onChange={(e) => setSelectedPersonId(e.target.value ? Number(e.target.value) : null)}
            >
              <option value="">-- Select Person --</option>

              {persons.map((person) => (
                <option key={person.person_id} value={person.person_id}>
                  {person.name}
                </option>
              ))}
            </select>

            <button disabled={selectedPersonId === null} onClick={() => fetchPersonRatings(selectedPersonId!)}>
              View Rating
            </button>
          </>
        ) : (
          <p>No persons found.</p>
        )}
      </div>

          {selectedPerson && (
            <><span> Profile:</span>
              <p>{selectedPerson.profile}</p>
            </>
          )}


      {/* Display Ratings for selected person */}

      <div className={styles["rating-summary"]}>
        <h2>Overall Rating</h2>
        <button type="button" onClick={() => router.push("/ratings")}>
          Add Rating
        </button>
        {showSection && (
          <>
            <h3>{overallRating.toFixed(1)} / 5</h3>
            <p>Based on {totalEvaluators} evaluators</p>
          </>
        )}
      </div>
      {/* Display Evaluator Summary and Ratings */}
      <div className={styles["evaluator-summary"]}>
        <h2>Evaluator Summary</h2>
        {showSection && (
          <>
            <table>
              <thead>
                <tr>
                  <th>Evaluator</th>
                  <th>Total Rating</th>

                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {evaluatorSummary.map((evaluator) => (
                  <tr key={evaluator.evaluator_id}>
                    <td>
                      {" "}
                      <User size={22} strokeWidth={1.5} />
                    </td>
                    <td>
                      {" "}
                      <StarRating value={evaluator.totalRating} readOnly={true} size={20} />{" "}
                    </td>
                    {/* <td>{evaluator.totalQuestions}</td> */}
                    <td>
                      <button onClick={() => setSelectedEvaluatorId(evaluator.evaluator_id)}>View Details</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
      {selectedEvaluatorId !== null && (
        <div className={styles["evaluator-details"]}>
          <h2>Rating Details</h2>

          {personRatings
            .filter((item) => item.evaluator_id === selectedEvaluatorId)
            .map((item) => (
              <div key={item.rating_id}>
                <p>Question ID: {item.question_id}</p>
                <StarRating value={item.rating} readOnly={true} size={20} />
              </div>
            ))}

          <button onClick={() => setSelectedEvaluatorId(null)}>Close Details</button>
        </div>
      )}
      {showSection && (
        <>
          <div className={styles["person-ratings"]}>
            <h2>Person Ratings</h2>

            {personRatings.length > 0 ? (
              <table>
                <thead>
                  <tr>
                    {/* <th>Rating ID</th> */}
                    <th>Evaluator</th>
                    {/* <th>Person ID</th> */}
                    <th>Question</th>
                    <th>Rating</th>
                    <th>Date</th>
                  </tr>
                </thead>

                <tbody>
                  {personRatings.map((item) => (
                    <tr key={item.rating_id}>
                      {/* <td>{item.rating_id}</td> */}

                      <td>
                        <div
                          className={styles["evaluator-tooltip-container"]}
                          onMouseEnter={() => {
                            setHoveredRatingId(item.rating_id);
                            handleEvaluatorClick(item.evaluator_id);
                          }}
                          onMouseLeave={() => {
                            setHoveredRatingId(null);
                          }}
                        >
                          <button type="button" title="View evaluator details" className="question-btn">
                            <User size={22} strokeWidth={1.5} />
                          </button>

                          {hoveredRatingId === item.rating_id && (
                            <div className={styles["evaluator-tooltip"]}>
                              {evaluators ? (
                                <>
                                  <strong>{evaluators.name}</strong>
                                  <span>{evaluators.email}</span>
                                </>
                              ) : (
                                <span>Loading...</span>
                              )}
                            </div>
                          )}
                        </div>
                      </td>

                      {/* <td>{item.person_id}</td> */}
                      <td>{item.question_id}</td>
                      <td>
                        <StarRating value={item.rating} readOnly={true} size={20} />
                      </td>
                      <td> {new Date(item.created_date).toLocaleDateString("en-US")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No ratings available.</p>
            )}
          </div>
        </>
      )}
      {/* {evaluators && (
        <div>
          {evaluators.name}, {evaluators.email}
        </div>
      )} */}
      {/* <div>selected category id: {selectedCategoryId}</div> */}
    </div>
  );
}
