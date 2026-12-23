import { sql } from "@/lib/db";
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
      { status: 500 },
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
      message: "Person Added Successfully",
    });
  } catch (error) {
    console.error("Error validating evaluator:", error);
    return NextResponse.json(
      { error: "Could not add person" },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request) {
  try {
    const person = await request.json();

    if (!person.personId) {
      return NextResponse.json(
        { error: "Person ID is required" },
        { status: 400 },
      );
    }

    const updated = await sql`
      UPDATE persons
      SET
        profile = ${person.profile},
        image_url=${person.imageUrl}
      WHERE person_id = ${person.personId}
      RETURNING *
    `;

    if (updated.length === 0) {
      return NextResponse.json({ error: "Person not found" }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: "Person Updated Successfully",
      person: updated[0],
    });
  } catch (error) {
    console.error("Error updating person:", error);
    return NextResponse.json(
      { error: "Could not update person" },
      { status: 500 },
    );
  }
}
