import { NextResponse } from "next/server";
import { sql } from '@/lib/db';


// export async function GET(request: Request) {
//   try {
//     const { searchParams } = new URL(request.url);
//     const category = searchParams.get("category");

//     const alerts = category
//       ? await sql`
//           SELECT *
//           FROM categories
//           WHERE name = ${category}
//           ORDER BY name ASC
//         `
//       : await sql`
//           SELECT *
//           FROM categories
//           ORDER BY name ASC
//         `;

//     return NextResponse.json({
//       success: true,
//       data: alerts,
//     });

//   } catch (error) {
//     console.error("Error retrieving alerts:", error);

//     return NextResponse.json(
//       { error: "Could not retrieve alerts" },
//       { status: 500 }
//     );
//   }
// }

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");

   const alerts = await sql`
  SELECT
    c.category_id,
    c.name,
    COALESCE(
      JSON_AGG(
        JSON_BUILD_OBJECT(
          'question_id', q.question_id,
          'description', q.description
        )
      ) FILTER (WHERE q.question_id IS NOT NULL),
      '[]'::json
    ) AS questions
  FROM categories c
  LEFT JOIN questions q
    ON c.category_id = q.category_id
  WHERE (${category}::text IS NULL OR c.name = ${category})
  GROUP BY c.category_id, c.name
  ORDER BY c.name ASC
`;

    return NextResponse.json({
      success: true,
      data: alerts,
    });

  } catch (error) {
    console.error("Error retrieving categories:", error);

    return NextResponse.json(
      { error: "Could not retrieve categories" },
      { status: 500 }
    );
  }
}