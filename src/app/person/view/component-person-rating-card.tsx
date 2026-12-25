"use client";

import { useRouter } from "next/navigation";
import StarRating from "@/components/star_ratings";
import styles from "./component-person-rating-card.module.css";
import { PersonWithRating } from "@/app/hooks/usePersons";

interface PersonCardProps {
  person: PersonWithRating;
}

export default function PersonRatingCard({ person }: PersonCardProps) {
  const router = useRouter();
  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={`/images/rotator/${person.image_url}`} alt={person.name} className={styles.profileImage} />
      </div>

      <div className={styles.cardContent}>
        <h3 className={styles.name}>{person.name}</h3>
        <h6 className={styles.category}>{person.category_name}</h6>
        <p className={styles.profile}>{person.profile || "No profile information available."}</p>

        <div className={styles.rating}>
          <StarRating value={person.total_rating} readOnly={true} size={22} />
        </div>

        <div className={styles.cardFooter}>
          <div className={styles.evaluatorCount}>Evaluated by {person.evaluator_count} people</div>

          <button
            type="button"
            className={styles.rateButton}
            onClick={() => router.push(`/person/rating?person_id=${person.person_id}`)}
          >
            Rate Now
          </button>
        </div>
      </div>
    </div>
  );
}
