import { sql } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const name = request.nextUrl.searchParams.get("q");

    if (!name?.trim()) {
      return NextResponse.json([]);
    }

    const results = await sql`
      SELECT *
      FROM persons
      WHERE name ILIKE ${name.trim() + "%"}
      ORDER BY name
    `;

    return NextResponse.json(results);

  } catch (error) {
    console.error("Error searching persons:", error);

    return NextResponse.json(
      { error: "Could not search persons" },
      { status: 500 },
    );
  }
}