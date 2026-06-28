"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/src/lib/supabase";
import UploadButton from "./upload-button";

export default function ProfileEditor() {
  const [profile, setProfile] = useState(null);
  const [username, setUsername] = useState("");

  useEffect(() => {
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user!.id)
        .single();
      setProfile(data);
      setUsername(data?.username ?? "");
    };
    load();
  }, []);

  const save = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    await supabase
      .from("profiles")
      .update({ username })
      .eq("id", user!.id);
  };

  return (
    <div className="space-y-6">
      {profile?.avatar_url && (
        <img
          src={profile.avatar_url}
          className="w-24 h-24 rounded-full border border-white/20"
        />
      )}

      <UploadButton endpoint="/api/avatar/upload" />

      <input
        className="w-full bg-white/5 border border-white/10 rounded px-3 py-2"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <button
        onClick={save}
        className="px-4 py-2 bg-orange-600 rounded hover:bg-orange-700"
      >
        Save
      </button>
    </div>
  );
}
