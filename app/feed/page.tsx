import { supabase } from "@/src/lib/supabase";
import FeedComposer from "@/components/feed-composer";

export default async function FeedPage() {
  const { data: posts } = await supabase
    .from("feed_posts")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <main className="max-w-2xl mx-auto py-10 space-y-10">
      <FeedComposer />

      {posts?.map((post) => (
        <div
          key={post.id}
          className="bg-white/5 border border-white/10 rounded p-4 space-y-3"
        >
          <p className="text-white/90">{post.content}</p>

          {post.media_url && (
            <audio controls src={post.media_url} className="w-full" />
          )}

          <p className="text-xs text-white/40">
            {new Date(post.created_at).toLocaleString()}
          </p>
        </div>
      ))}
    </main>
  );
}
