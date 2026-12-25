import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function GET() {
  try {
    const rows = await sql`
  SELECT
    p.person_id,
    p.name,
    p.profile,
    p.image_url,
    c.name AS category_name,
    COALESCE(ROUND(AVG(pr.rating), 1), 0) AS total_rating,
    COUNT(DISTINCT pr.evaluator_id) AS evaluator_count
  FROM Persons AS p
  LEFT JOIN categories AS c
    ON c.category_id = p.category_id
  LEFT JOIN person_ratings AS pr
    ON pr.person_id = p.person_id
  GROUP BY
    p.person_id,
    p.name,
    p.profile,
    p.image_url,
    c.name
  ORDER BY
    total_rating DESC,
    p.name ASC;
`;

    return NextResponse.json({ persons: rows }, { status: 200 });
  } catch (error) {
    console.error("Error fetching persons with ratings:", error);
    return NextResponse.json({ error: "Failed to fetch persons" }, { status: 500 });
  }
}
