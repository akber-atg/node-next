import { useState } from "react";

import "./categoriesRadioBtns.css";

interface Categories {
  category_id: number;
  name: string;
}

interface CategoriesRadioProps {
  categories: Categories[];
  onChange: (categoryId: number) => void;
}

export default function CategoriesRadio({
  categories,
  onChange,
}: CategoriesRadioProps) {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const handleChange = (id: number) => {
    //  alert(`Child: ${id}`);
    setSelectedId(id);
    onChange(id);
  };

  return (
    <fieldset className="categories-radio legend-section-border">
      <legend>Available Categories</legend>

      {categories.map((category) => (
        <label key={category.category_id}>
          <input
            type="radio"
            name="category"
            value={category.category_id}
            checked={selectedId === category.category_id}
            onChange={(e) => {
              handleChange(category.category_id);
            }}
          />
          {category.name}
        </label>
      ))}
    </fieldset>
  );
}
