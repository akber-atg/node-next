import { sql } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";


export async function POST(request: Request) {
  try {
    const question = await request.json();
    await sql`
     INSERT INTO questions
     (category_id, description)
     values (${question.category_id}, ${question.description})
    `;

    return NextResponse.json({
      success: true,
      message: "Question Added Successfully",
    });
  } catch (error) {
    console.error("Error validating evaluator:", error);
    return NextResponse.json(
      { error: "Could not add person" },
      { status: 500 },
    );
  }
}

export async function GET(request: Request) {
      const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");

  try {
    const questions = await sql`SELECT * FROM questions WHERE category_id = ${category}`;
    return NextResponse.json(questions);
  } catch (error) {
    console.error("Error fetching questions:", error);
    return NextResponse.json(
      { error: "Could not fetch questions" },
      { status: 500 },
    );
  } 
} 

export async function PUT(request: Request) {
  try {
    const question = await request.json();
    await sql`
     UPDATE questions
     SET category_id = ${question.category_id}, description = ${question.description}
     WHERE question_id = ${question.question_id}
    `;

    return NextResponse.json({
      success: true,
      message: "Question Updated Successfully",
    });
  } catch (error) {
    console.error("Error validating evaluator:", error);
    return NextResponse.json(
      { error: "Could not update question" },
      { status: 500 },
    );
  }
}



