// // app/contact/page.tsx
"use client";

import CategoriesRadio from "@/app/person/view/categoriesRadioBtns";
import Questions from "./component-questions";
import Profile from "./component-profile";
import EvaluatorSummaryTable from "./component-evaluator-summary";
import RatingDetails from "./component-rating-details";
import styles from "@/app/person/addperson/person.module.css";
import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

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
  person_id: number | null;
  comments: string | null;
}

export default function ViewPersonRating() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null,
  );

  const [alertData, setAlertData] = useState<Categories[]>([]);
  const [persons, setPersons] = useState<Person[]>([]);
  const [evaluator, setEvaluator] = useState<evaluator | null>(null);

  // const [hoveredRatingId, setHoveredRatingId] = useState<number | null>(null);
  const [selectedPersonId, setSelectedPersonId] = useState<number | null>(null);
  const [selectedEvaluatorId, setSelectedEvaluatorId] = useState<number | null>(
    null,
  );
  const [personRatings, setPersonRatings] = useState<personRating[]>([]);
  const [ratingLoading, setRatingLoading] = useState(false);
  const [showSection, setShowSection] = useState(false);

  // const [showQuestions, setShowQuestions] = useState(false);
  // const [showRatingDetails, setShowRatingDetails] = useState(false);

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
      ? ratingSummary.reduce(
          (sum, evaluator) =>
            sum + evaluator.totalRating / evaluator.totalQuestions,
          0,
        ) / totalEvaluators
      : 0;

  const evaluatorSummary = useMemo(() => {
    const grouped = personRatings.reduce(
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
    );

    return Object.values(grouped).map((summary) => ({
      ...summary,
      totalRating:
        summary.totalQuestions > 0
          ? summary.totalRating / summary.totalQuestions
          : 0,
    }));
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
        const response = await fetch(
          `/api/person?categoryId=${selectedCategoryId}`,
        );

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

  useEffect(() => {
    if (selectedEvaluatorId == null) return;
    const fetchEvaluator = async () => {
      try {
        const params = new URLSearchParams({
          evaluator_id: String(selectedEvaluatorId),
          person_id: String(selectedPersonId),
        });

        const response = await fetch(`/api/evaluator/?${params.toString()}`);

        if (!response.ok) {
          throw new Error("Failed to fetch evaluator details");
        }

        const result = await response.json();

        setEvaluator(result[0] ?? null);
      } catch (error) {
        console.error("Error fetching evaluator details:", error);
        setEvaluator(null);
      }
    };

    fetchEvaluator();
  }, [selectedEvaluatorId]);

  const handlePersonChangeClick = async (personId: number | null) => {
    setSelectedPersonId(personId);
    if (personId !== null) {
      await fetchPersonRatings(personId);
    }
  };

  return (
    <>
      <h3>View Rating</h3>
      {loading ? (
        <p>Loading categories...</p>
      ) : alertData.length > 0 ? (
        <CategoriesRadio
          categories={alertData}
          onChange={(id) => {
            setPersonRatings([]);
            setSelectedPersonId(null);
            setSelectedCategoryId(id);
            setEvaluator(null);
          }}
        />
      ) : (
        <p>No alerts available.</p>
      )}

      <Questions questions={selectedQuestions} />

      {/* Show  Persons in selected category */}

      <div className={styles["persons-list"]}>
        <h6>Choose a Person</h6>

        {/* {persons.length > 0 ? (
          <> */}
        <select
          value={selectedPersonId ?? ""}
          onChange={(e) =>
            handlePersonChangeClick(
              e.target.value ? Number(e.target.value) : null,
            )
          }
        >
          <option value="">-- Select Person --</option>

          {persons.map((person) => (
            <option key={person.person_id} value={person.person_id}>
              {person.name}
            </option>
          ))}
        </select>

        <Link href="/ratings" className="btn btn-info">
          Add New Ratings
        </Link>
        {/* </>
        ) : (
          <p>No persons found.</p>
        )} */}
      </div>
      {selectedPerson && (
        <Profile
          profile={selectedPerson.profile}
          imageUrl="
          /images/profile-default.png"
        />
      )}

      {/* Display Ratings for selected person */}

      <div className={styles["rating-summary"]}>
        <fieldset className="rating-details-box legend-section-border">
          <legend>
            <span>Overall Rating</span>
          </legend>
          {showSection ? (
            <div className={styles.ratingSummary}>
              <span className={styles.ratingPart}>
                <span className={styles.highlightNumber}>
                  {overallRating.toFixed(1)}
                </span>{" "}
                <span className={styles.highlightNumber}>/ 5</span>
              </span>

              <span className={styles.divider}>•</span>

              <span className={styles.ratingPart}>
                Based on{" "}
                <span className={styles.highlightNumber}>
                  {totalEvaluators}
                </span>{" "}
                {totalEvaluators === 1 ? "evaluator" : "evaluators"}
              </span>
            </div>
          ) : (
            <p className="emptyMessage">Choose category and a person </p>
          )}
        </fieldset>
      </div>

      {/* Display Evaluator Summary and Ratings */}

      <div className={styles.wrapper}>
        {/* LEFT COLUMN (50%) */}
        <div className={styles.leftColumn}>
          <fieldset className="rating-details-box legend-section-border">
            <legend>
              <span>Rating Details</span>
            </legend>
            <EvaluatorSummaryTable
              evaluatorSummary={evaluatorSummary}
              onSelectEvaluator={setSelectedEvaluatorId}
            />
          </fieldset>
        </div>

        <div className={styles.rightColumn}>
          <RatingDetails
            evaluator={evaluator}
            personRatings={personRatings}
            selectedEvaluatorId={selectedEvaluatorId}
            questions={selectedQuestions}
          />
        </div>
      </div>
    </>
  );
}
