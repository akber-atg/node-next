"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import { useRouter } from "next/navigation";
import styles from "./viewperson.module.css";

export interface PersonSummary {
  person_id: number;
  name: string;
  profile: string;
  image_url: string;
  category_id: number;
  category_name: string;
  average_rating: number | null;
  total_evaluators: number;
}

export interface Question {
  question_id: number;
  description: string;
}

export interface RatingEntry {
  rating_id: number;
  evaluator_id: number;
  rating: number;
}

export interface QuestionRating {
  question_id: number;
  description: string;
  avg_rating: number | null;
  ratings: RatingEntry[];
}

export interface EvaluatorRating {
  evaluator_id: number;
  name: string;
  email: string;
  avg_rating: number;
  questions_rated: number;
}

export interface EvaluatorComment {
  evaluator_id: number;
  name: string;
  email: string;
  comments: string;
}

export interface PersonEvaluationResult {
  person: PersonSummary | null;
  questions: Question[];
  question_ratings: QuestionRating[];
  evaluator_ratings: EvaluatorRating[];
  comments: EvaluatorComment[];
}

export default function ViewPerson() {
  const router = useRouter();
  const [evaluation, setEvaluation] = useState<PersonEvaluationResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  //
  const imageBasePath = process.env.NEXT_PUBLIC_PROFILE_IMAGE_PATH_VERCEL ?? "/images/rotator/";

  const searchParams = useSearchParams();
  const personId = searchParams.get("person_id");

  useEffect(() => {
    const loadPersonEvaluation = async () => {
      try {
        const response = await fetch(`/api/person/rating?person_id=${personId}`);
        if (!response.ok) {
          throw new Error("Failed to load person evaluation");
        }

        const rows = await response.json();
        const raw = rows?.[0]?.result;

        if (!raw) {
          setEvaluation(null);
          return;
        }

        const parsed: PersonEvaluationResult = typeof raw === "string" ? JSON.parse(raw) : raw;

        setEvaluation(parsed);
      } catch (err) {
        console.error("Error loading person evaluation:", err);
        setError("Could not load person evaluation.");
      } finally {
        setLoading(false);
      }
    };

    loadPersonEvaluation();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!evaluation || !evaluation.person) return <p>No data found.</p>;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className="titleRow">
          <h1 className={styles.title}>{evaluation.person.name}</h1>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => router.push(`/person/rating?person_id=${evaluation.person?.person_id}`)}
          >
            Rate Now
          </button>
        </div>
        <div className={styles.metaBar}>
          <span className={styles.badge}>Category: {evaluation.person.category_name}</span>
          <span className={`${styles.badge} ${styles.badgeHighlight}`}>
            Average Rating: {evaluation.person.average_rating ?? "N/A"}
          </span>
          <span className={styles.badge}>Evaluators: {evaluation.person.total_evaluators}</span>
        </div>
        <img src={`${imageBasePath}${evaluation.person.image_url}`} className={styles.profileImage}></img>
        <p className={styles.profile}>{evaluation.person.profile}</p>
      </div>

      <h2 className={styles.sectionTitle}>Individual Question Rating</h2>
      <ul className={styles.list}>
        {evaluation.question_ratings.map((q) => (
          <li key={q.question_id} className={styles.card}>
            <span className={styles.cardText}>{q.description}</span>
            <span className={styles.score}>{q.avg_rating ?? "N/A"}</span>
          </li>
        ))}
      </ul>

      <h2 className={styles.sectionTitle}>Evaluator Ratings</h2>
      <ul className={styles.list}>
        {evaluation.evaluator_ratings.map((er) => (
          <li key={er.evaluator_id} className={styles.card}>
            <div className={styles.cardText}>
              <strong>{er.name}</strong>
              <span className={styles.subText}>
                {er.email} &middot; {er.questions_rated} questions rated
              </span>
            </div>
            <span className={styles.score}>{er.avg_rating}</span>
          </li>
        ))}
      </ul>

      <h2 className={styles.sectionTitle}>Comments</h2>
      <ul className={styles.list}>
        {evaluation.comments.map((c) => (
          <li key={c.evaluator_id} className={styles.commentCard}>
            <span className={styles.commentAuthor}>{c.name}</span>
            {c.comments}
          </li>
        ))}
      </ul>
    </div>
  );
}
