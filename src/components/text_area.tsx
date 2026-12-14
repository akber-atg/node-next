"use client";
import  "./text_area.css";
interface CharacterLimitedTextAreaProps {
  maxLength: number;
  rows: number;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function CharacterLimitedTextArea({
  maxLength,
  rows,
  value,
  onChange,
  placeholder = "Enter your comments...",
}: CharacterLimitedTextAreaProps) {
  const charactersTyped = value.length;
  const charactersRemaining = maxLength - charactersTyped;

  return (
    <div className="textarea-container">
      <textarea
        rows={rows}
        maxLength={maxLength}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />

      <div className="textarea-counter">
        <span>{charactersTyped} characters typed</span>
        <span>{charactersRemaining} remaining</span>
      </div>
    </div>
  );
}