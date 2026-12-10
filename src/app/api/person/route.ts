
import { sql } from '@/lib/db';
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
   try {
    const categoryId = request.nextUrl.searchParams.get("categoryId");

    const userquery = categoryId
      ? await sql`
          SELECT * FROM persons
          WHERE category_id = ${categoryId}
        `
      : await sql`
          SELECT * FROM persons
        `;

    return NextResponse.json(userquery);

  } catch (error) {
    console.error("Error fetching persons:", error);

    return NextResponse.json(
      { error: "Could not retrieve persons" },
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