import { NextResponse } from "next/server";
import { uploadToBucket } from "@/src/lib/upload";

export async function POST(req: Request) {
  const form = await req.formData();
  const file = form.get("file") as File;

  const result = await uploadToBucket("recordings", file);

  return NextResponse.json({ ok: true, ...result });
}
