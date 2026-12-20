import { sql } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const evaluatorId = request.nextUrl.searchParams.get("evaluator_id");
    const personId = request.nextUrl.searchParams.get("person_id");

    const userquery =
      evaluatorId && personId
        ? await sql`
        SELECT
          eu.evaluator_id,
          eu.name,
          eu.email,
          ec.person_id,
          ec.comments
        FROM evaluation_users eu
        LEFT JOIN evaluator_comments ec
          ON eu.evaluator_id = ec.evaluator_id
          AND ec.person_id = ${personId}
          AND ec.is_active = true
        WHERE eu.evaluator_id = ${evaluatorId}
      `
        : await sql`
        SELECT
          eu.evaluator_id,
          eu.name,
          eu.email,
          ec.person_id,
          ec.comments
        FROM evaluation_users eu
        LEFT JOIN evaluator_comments ec
          ON eu.evaluator_id = ec.evaluator_id
          AND ec.is_active = true
      `;

    return NextResponse.json(userquery);
  } catch (error) {
    console.error("Error fetching evaluator details:", error);

    return NextResponse.json(
      { error: "Could not retrieve evaluator details" },
      { status: 500 },
    );
  }
}
