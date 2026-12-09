import { NextResponse } from "next/server";
import { sql } from '@/lib/db';


export async function POST(request: Request) {
  try {

    const alert = await request.json();
    await sql`
     INSERT INTO alerts
     (title, details, category, start_date, end_date, url)
     values (${alert.title}, ${alert.details}, ${alert.categoryId}, ${alert.startingDate}, ${alert.endingDate}, ${alert.url})
    `;

     return NextResponse.json({
            success: true,
            message: "Alert Added Successfully"
        });

  } catch (error) {
    console.error("Error validating evaluator:", error);
    return NextResponse.json(
      { error: "Could not add alert" },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");

    const alerts = category
      ? await sql`
          SELECT *
          FROM alerts
          WHERE category = ${category}
          ORDER BY start_date DESC
        `
      : await sql`
          SELECT *
          FROM alerts
          ORDER BY start_date DESC
        `;

    return NextResponse.json({
      success: true,
      data: alerts,
    });

  } catch (error) {
    console.error("Error retrieving alerts:", error);

    return NextResponse.json(
      { error: "Could not retrieve alerts" },
      { status: 500 }
    );
  }
}