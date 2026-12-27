import { NextRequest, NextResponse } from "next/server";
import { put } from "@vercel/blob";
export const runtime = "nodejs";
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const customFileName = formData.get("fileName");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Please select an image." }, { status: 400 });
    }

    const allowedTypes: Record<string, string> = {
      "image/jpeg": ".jpg",
      "image/png": ".png",
      "image/webp": ".webp",
      "image/gif": ".gif",
    };

    const extension = allowedTypes[file.type];

    if (!extension) {
      return NextResponse.json({ error: "Only JPEG, PNG, WebP, and GIF images are allowed." }, { status: 400 });
    }

    const maxSize = 5 * 1024 * 1024;

    if (file.size === 0 || file.size > maxSize) {
      return NextResponse.json({ error: "Image must be smaller than 5 MB." }, { status: 400 });
    }

    if (!customFileName) {
      return NextResponse.json({ error: "Please provide a file name." }, { status: 400 });
    }

    const blob = await put(`ratings/${customFileName}`, file, {
      access: "public",
      contentType: file.type,
      addRandomSuffix: false,
    });

    return NextResponse.json(
      {
        message: "Image uploaded successfully.",
        customFileName,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Image upload failed:", error);

    return NextResponse.json({ error: "Unable to upload the image." }, { status: 500 });
  }
}
