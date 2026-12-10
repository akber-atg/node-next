
import { sql } from '@/lib/db';
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
   try {
    const evaluatorId = request.nextUrl.searchParams.get("evaluator_id");

    const userquery = evaluatorId
      ? await sql`
          SELECT * FROM evaluation_users
          WHERE evaluator_id = ${evaluatorId}
        `
      : await sql`
          SELECT * FROM evaluation_users
        `;

    return NextResponse.json(userquery);

  } catch (error) {
    console.error("Error fetching evaluator details:", error);

    return NextResponse.json(
      { error: "Could not retrieve evaluator details" },
      { status: 500 }
    );
  }
}

