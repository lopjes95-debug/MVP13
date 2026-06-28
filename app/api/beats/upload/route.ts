import { NextResponse } from "next/server";
import { uploadToBucket } from "@/src/lib/upload";
import { supabase } from "@/src/lib/supabase";

export async function POST(req: Request) {
  const form = await req.formData();
  const file = form.get("file") as File;
  const title = form.get("title") as string;

  const result = await uploadToBucket("beats", file);

  const {
    data: { user },
  } = await supabase.auth.getUser();

  await supabase.from("beats_meta").insert({
    owner: user!.id,
    title: title ?? file.name,
    url: result.url,
  });

  return NextResponse.json({ ok: true, ...result });
}
