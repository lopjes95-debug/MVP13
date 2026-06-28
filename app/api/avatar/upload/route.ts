import { NextResponse } from "next/server";
import { uploadToBucket } from "@/src/lib/upload";
import { supabase } from "@/src/lib/supabase";

export async function POST(req: Request) {
  const form = await req.formData();
  const file = form.get("file") as File;

  const result = await uploadToBucket("avatars", file);

  const {
    data: { user },
  } = await supabase.auth.getUser();

  await supabase
    .from("profiles")
    .update({ avatar_url: result.url })
    .eq("id", user!.id);

  return NextResponse.json({ ok: true, ...result });
}
