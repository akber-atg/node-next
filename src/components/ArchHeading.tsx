interface ArcHeadingProps {
  text: string;
  size?: number;
  weight?: number;
  fill?: string;
}

const arcStyle = {
    display: "block",
    height: "55px",
    marginTop: "0",
    marginBottom: "0"
};

export default function ArcHeading({ text, size, weight, fill }: ArcHeadingProps) {
  return (
    <svg  style={arcStyle } viewBox="0 0 300 100" width="100%" role="img" aria-label={text}>
      <defs>
        <path id="headingArc" d="M 30,80 Q 150,-20 270,80" />
      </defs>

      <text fill={fill || "#c08497"} fontSize={size || "50"} fontWeight={weight || "600"}>
        <textPath href="#headingArc" startOffset="50%" textAnchor="middle">
          {text}
        </textPath>
      </text>
    </svg>
  );
}
