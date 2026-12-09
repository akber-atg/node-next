import { NextResponse } from "next/server";
import { sql } from '@/lib/db';

export async function GET() {
  try {

    const userquery = await sql`
    SELECT * FROM persons
`;
    return NextResponse.json(userquery);

  } catch (error) {
    console.error("Error validating evaluator:", error);

    return NextResponse.json(
      { error: "Could not validate evaluator" },
      { status: 500 }
    );
  }
}


export async function POST(request: Request) {
  try {

    const person = await request.json();
    await sql`
     INSERT INTO persons
     (name, category_id, profile)
     values (${person.firstName + " " + person.lastName}, ${person.categoryId}, ${person.profile})
    `;

     return NextResponse.json({
            success: true,
            message: "Person Added Successfully"
        });

  } catch (error) {
    console.error("Error validating evaluator:", error);
    return NextResponse.json(
      { error: "Could not add person" },
      { status: 500 }
    );
  }
}