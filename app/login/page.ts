import { supabase } from "@/src/lib/supabase";

export default async function LandingPage() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    // redirect logged-in users
    return redirect("/feed");
  }

  return (
    // cinematic landing page here
  );
}
