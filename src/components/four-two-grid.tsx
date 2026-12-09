import React from "react";

import styles from "./four-two.module.css";

import { UsersRound, CalendarCheck, Sparkles, MapPin } from "lucide-react";
import ArcHeading from "./ArchHeading";

const cards = [
  {
    icon: UsersRound,
    title: "Our Team",
    description: "Meet our talented team.",
    button: "Learn More",
  },
  {
    icon: CalendarCheck,
    title: "Appointments",
    description: "Book your next visit.",
    button: "Book Now",
  },
  {
    icon: Sparkles,
    title: "Our Services",
    description: "Explore our beauty services.",
    button: "Explore",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    description: "Find our salon location.",
    button: "Get Directions",
  },
];

export default function FourTwoGrid() {
  return (
    <div className={styles.cardGrid}>
      {cards.map((card, index) => {
        const Icon = card.icon;

        return (
          <div className={styles.card} key={index}>
            <div className={styles.cardHeader}>
              <ArcHeading text={card.title} size={40} weight={600} fill={"blue"} />
            </div>
            <Icon className={styles.cardIcon} />
            <p>{card.description}</p>

            <button>{card.button}</button>
          </div>
        );
      })}
    </div>
  );
}
