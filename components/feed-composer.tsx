"use client";

import { useState } from "react";
import UploadButton from "./upload-button";

export default function FeedComposer() {
  const [content, setContent] = useState("");
  const [mediaUrl, setMediaUrl] = useState(null);

  const post = async () => {
    await fetch("/api/feed/post", {
      method: "POST",
      body: JSON.stringify({ content, mediaUrl }),
      headers: { "Content-Type": "application/json" },
    });

    setContent("");
    setMediaUrl(null);
  };

  return (
    <div className="space-y-3">
      <textarea
        className="w-full bg-white/5 border border-white/10 rounded p-3"
        placeholder="Drop something in the Yard..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <UploadButton
        endpoint="/api/recordings/upload"
        onUploaded={(url) => setMediaUrl(url)}
      />

      <button
        onClick={post}
        className="px-4 py-2 bg-orange-600 rounded hover:bg-orange-700"
      >
        Post
      </button>
    </div>
  );
}
