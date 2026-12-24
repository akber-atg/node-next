import React from "react";
import { Check, Star } from "lucide-react";
import styles from "./list_items.module.css";

interface CheckListProps {
  items: string[];
}

const CheckList: React.FC<CheckListProps> = ({ items }) => {
  return (
    <div className={styles.listDiv}>
      <ul className={styles.list}>
        {items.map((item, index) => (
          <li key={index} className={styles.item}>
            <span className={styles.checkIcon}>
              <Star size={16} strokeWidth={3} />
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CheckList;
