import { sql } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("person_id");

    if (!id) {
      return NextResponse.json(
        { error: "person_id is required" },
        { status: 400 },
      );
    }

    const personId = Number(id);

    if (Number.isNaN(personId)) {
      return NextResponse.json(
        { error: "person_id must be a valid number" },
        { status: 400 },
      );
    }

    const userquery = await sql`
      WITH
      -- 1. Get the person and their category
      person_info AS (
          SELECT
              p.person_id,
              p.name,
              p.profile,
              p.image_url,
              p.category_id,
              c.name AS category_name
          FROM persons p
          LEFT JOIN categories c
              ON p.category_id = c.category_id
          WHERE p.person_id = ${personId}
      ),

      -- 2. Get all questions for that person's category
      category_questions AS (
          SELECT
              q.question_id,
              q.description
          FROM questions q
          JOIN person_info pi
              ON q.category_id = pi.category_id
      ),

      -- 3. Get all ratings for this person
      ratings_for_person AS (
          SELECT
              pr.rating_id,
              pr.evaluator_id,
              pr.question_id,
              pr.rating
          FROM person_ratings pr
          WHERE pr.person_id = ${personId}
      ),

      -- 4. Overall summary: consolidated average (1-5) & total unique evaluators
      overall_stats AS (
          SELECT
              ROUND(AVG(rating)::numeric, 2) AS overall_avg_rating,
              COUNT(DISTINCT evaluator_id) AS total_evaluators
          FROM ratings_for_person
      ),

      -- 5. Question ratings: each question with its description, avg rating, and raw ratings
      question_ratings AS (
          SELECT
              cq.question_id,
              cq.description,
              ROUND(AVG(rfp.rating)::numeric, 2) AS avg_rating,
              COALESCE(
                  json_agg(
                      json_build_object(
                          'rating_id', rfp.rating_id,
                          'evaluator_id', rfp.evaluator_id,
                          'rating', rfp.rating
                      ) ORDER BY rfp.evaluator_id
                  ) FILTER (WHERE rfp.rating_id IS NOT NULL),
                  '[]'::json
              ) AS ratings
          FROM category_questions cq
          LEFT JOIN ratings_for_person rfp
              ON cq.question_id = rfp.question_id
          GROUP BY cq.question_id, cq.description
          ORDER BY cq.question_id
      ),

      -- 6. Average rating given by each evaluator
      evaluator_ratings AS (
          SELECT
              rfp.evaluator_id,
              eu.name,
              eu.email,
              ROUND(AVG(rfp.rating)::numeric, 2) AS avg_rating,
              COUNT(rfp.rating_id) AS questions_rated
          FROM ratings_for_person rfp
          LEFT JOIN evaluation_users eu
              ON rfp.evaluator_id = eu.evaluator_id
          GROUP BY rfp.evaluator_id, eu.name, eu.email
          ORDER BY rfp.evaluator_id
      ),

      -- 7. Evaluator comments joined with evaluator user details
      comments_list AS (
          SELECT
              ec.evaluator_id,
              eu.name,
              eu.email,
              ec.comments
          FROM evaluator_comments ec
          LEFT JOIN evaluation_users eu
              ON ec.evaluator_id = eu.evaluator_id
          WHERE ec.person_id = ${personId}
          ORDER BY ec.evaluator_id
      )

      -- Final single JSON result
      SELECT json_build_object(
          'person', (
              SELECT json_build_object(
                  'person_id', pi.person_id,
                  'name', pi.name,
                  'profile', pi.profile,
                  'image_url', pi.image_url,
                  'category_id', pi.category_id,
                  'category_name', pi.category_name,
                  'average_rating', os.overall_avg_rating,
                  'total_evaluators', os.total_evaluators
              )
              FROM person_info pi
              CROSS JOIN overall_stats os
          ),
          'questions', COALESCE(
              (SELECT json_agg(
                  json_build_object(
                      'question_id', question_id,
                      'description', description
                  ) ORDER BY question_id
              ) FROM category_questions),
              '[]'::json
          ),
          'question_ratings', COALESCE(
              (SELECT json_agg(qr) FROM question_ratings qr),
              '[]'::json
          ),
          'evaluator_ratings', COALESCE(
              (SELECT json_agg(er) FROM evaluator_ratings er),
              '[]'::json
          ),
          'comments', COALESCE(
              (SELECT json_agg(cl) FROM comments_list cl),
              '[]'::json
          )
      ) AS result;
    `;

    return NextResponse.json(userquery);
  } catch (error) {
    console.error("Error fetching person rating:", error);

    return NextResponse.json(
      { error: "Could not retrieve person rating" },
      { status: 500 },
    );
  }
}
