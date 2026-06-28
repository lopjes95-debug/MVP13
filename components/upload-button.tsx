"use client";

import { useState } from "react";

export default function UploadButton({ endpoint, onUploaded }) {
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);

    const form = new FormData();
    form.append("file", file);

    const res = await fetch(endpoint, {
      method: "POST",
      body: form,
    });

    const data = await res.json();
    setLoading(false);

    onUploaded?.(data.url);
  };

  return (
    <label className="cursor-pointer px-4 py-2 bg-orange-600 rounded hover:bg-orange-700">
      {loading ? "Uploading..." : "Upload File"}
      <input type="file" className="hidden" onChange={handleUpload} />
    </label>
  );
}
