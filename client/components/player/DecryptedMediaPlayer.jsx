"use client";

import { useState } from "react";
import { fetchFromIPFS } from "@/utils/fetchFromIPFS";
import { decryptMedia } from "@/components/encryption/decryptMedia";

export default function DecryptedMediaPlayer({
  cid,
  key,
  iv,
  mimeType,
}) {
  const [mediaURL, setMediaURL] = useState(null);
  const [status, setStatus] = useState("");

  const handlePlay = async () => {
    try {
      setStatus("Fetching from IPFS...");

      const encryptedBuffer = await fetchFromIPFS(cid);

      setStatus("Decrypting...");
      const decryptedBuffer = await decryptMedia(
        encryptedBuffer,
        key,
        iv
      );

      const blob = new Blob([decryptedBuffer], { type: mimeType });
      const url = URL.createObjectURL(blob);

      setMediaURL(url);
      setStatus("Ready ▶️");
    } catch (e) {
      console.error(e);
      setStatus("Failed ❌");
    }
  };

  return (
    <div className="p-4 border rounded-xl max-w-md mt-4">
      <button
        onClick={handlePlay}
        className="px-4 py-2 bg-purple-600 text-white rounded"
      >
        Decrypt & Play
      </button>

      {status && <p className="mt-2 text-sm">{status}</p>}

      {mediaURL && mimeType.startsWith("audio") && (
        <audio controls src={mediaURL} className="mt-3 w-full" />
      )}

      {mediaURL && mimeType.startsWith("video") && (
        <video controls src={mediaURL} className="mt-3 w-full rounded" />
      )}
    </div>
  );
}
