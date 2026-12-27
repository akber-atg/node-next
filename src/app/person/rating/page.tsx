"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
// css
import styles from "@/app/person/addperson/person.module.css";

//components
import StarRating from "@/components/star_ratings";
import CharacterLimitedTextArea from "@/components/text_area";
import type { Person, Category, EvaluationUser } from "@/components/star_ratings";
import ResponsiveImage from "@/components/responsive_image";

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
  const vercelImageBasePath = process.env.NEXT_PUBLIC_PROFILE_IMAGE_PATH_VERCEL ?? "";
  const router = useRouter();
  const [statusMessage, setStatusMessage] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

  //read query parameter
  const searchParams = useSearchParams();
  const id = searchParams.get("person_id");

  console.log("Search params:", searchParams.toString());
  console.log("Person ID:", id);

  const [selectedPersonId, setSelectedPersonId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [personRatings, setPersonRatings] = useState<PersonRating[]>([]);
  const [persons, setPersons] = useState<Person[]>([]);
  const [comments, setComments] = useState<string>("");
  const [showSuccess, setShowSuccess] = useState(false);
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
        const response = await fetch("/api/person/person-rating");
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
    if (id) {
      setSelectedPersonId(Number(id));
    }
  }, []);

  // Find selected person
  const selectedPerson = persons.find((p) => p.person_id === selectedPersonId);

  // Find person's category
  const selectedCategory = categories.find((c) => c.category_id === selectedPerson?.category_id);

  // Get existing rating for a question
  const getRating = (questionId: number) => {
    return personRatings.find((r) => r.personId === selectedPersonId && r.questionId === questionId)?.rating ?? 0;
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
          comments,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error);
        return;
      }

      setShowSuccess(true);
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

    if (!validName || !validEmail || !selectedPersonId) {
      setStatusMessage({
        type: "error",
        text: "Please enter a valid name, email address & select a person.",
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
        text: error instanceof Error ? error.message : "You have already rated this person",
      });
    }
  };

  // Add or update rating
  const updateRating = (questionId: number, rating: number) => {
    if (selectedPersonId === null) return;
    setPersonRatings((prev) => {
      const existingIndex = prev.findIndex((r) => r.personId === selectedPersonId && r.questionId === questionId);

      if (existingIndex !== -1) {
        return prev.map((item, index) => (index === existingIndex ? { ...item, rating } : item));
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
    <>
      <section className="hero" style={{ marginBottom: "2rem", position: "relative" }}>
        <ResponsiveImage
          smallImage={`${vercelImageBasePath}background-sm.jpg`}
          largeImage={`${vercelImageBasePath}background.jpg`}
          alt="Honest Rating"
          className="hero-bg"
        />
      </section>
      <div className={styles.wrapper}>
        {/* LEFT COLUMN (50%) */}
        <div className={styles.leftColumn}>
          <p>Share honest, constructive feedback to help evaluate performance across key categories.</p>
          <ul className="checklist">
            <li>
              <span>Verify your identity</span> - Enter your name and email address to verify your session.
            </li>
            <li>
              <span>Select Evaluation</span> - Select the person you want to evaluate from the list.
            </li>
            <li>
              <span>Access Core competencies</span> - Rate each question from 1 to 5 stars and save your submission.
            </li>
            <li>
              <span>Submit Securely</span> - Rate each question from 1 to 5 stars and save your submission.
            </li>
          </ul>
          <p className="mutedNote">
            All responses are confidential and used exclusively for constructive feedback and performace development
          </p>
        </div>

        {/* RIGHT COLUMN (50%) */}
        <div className={styles.rightColumn}>
          {/* Evaluator Details: Always visible, locked once validated */}
          <fieldset
            disabled={isValidated}
            className="evaluator-details"
            style={{ border: "none", padding: 0, margin: 0 }}
          >
            <div>
              <label>Your Name</label>
              <input
                type="text"
                value={evaluator.name}
                onChange={(e) =>
                  setEvaluator({
                    ...evaluator,
                    name: e.target.value,
                  })
                }
                className={styles.input}
              />
            </div>

            <div>
              <label>Email Address</label>
              <input
                type="email"
                value={evaluator.email}
                onChange={(e) =>
                  setEvaluator({
                    ...evaluator,
                    email: e.target.value,
                  })
                }
                className={styles.input}
              />
            </div>

            <div>
              <label>Select Person</label>
              <select
                value={selectedPersonId ?? ""}
                onChange={(e) => setSelectedPersonId(e.target.value ? Number(e.target.value) : null)}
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
              <div role="alert" className={statusMessage.type === "error" ? styles.errorBanner : styles.successBanner}>
                {statusMessage.text}
              </div>
            )}

            {!isValidated && (
              <div className="buttonGroup">
                <button type="button" onClick={validateEvaluator} className="btn btn-info actionBtn">
                  Confirm
                </button>
                <Link href="/person/view" className="btn btn-info actionBtn">
                  <span>View Ratings</span>
                  <ArrowUpRight size={18} strokeWidth={2} />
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
                      <label>{question.description}</label>
                      <div>
                        <StarRating
                          value={getRating(question.question_id)}
                          onChange={(rating) => updateRating(question.question_id, rating)}
                        />
                      </div>
                    </div>
                  ))}
                </>
              )}

              <CharacterLimitedTextArea
                maxLength={500}
                rows={5}
                value={comments}
                onChange={setComments}
                placeholder="Enter evaluator comments..."
              />

              <button type="button" onClick={addRatingsToDatabase} className="btn btn-info">
                Save My Ratings
              </button>
            </>
          )}
        </div>

        {showSuccess && (
          <div className="successOverlay">
            <div className="successPopup">
              <div className="successIcon">✓</div>
              <h2>Success!</h2>
              <p>thanks - ratings submitted successfully.</p>
              <button
                type="button"
                onClick={() => {
                  setShowSuccess(false);
                  router.push("/person/view");
                }}
              >
                Continue
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default RatingForm;
