"use client";

import { useEffect, useRef, useState } from "react";
import { useMediaRecorder } from "@/hooks/useMediaRecorder";
import { blobToArrayBuffer } from "@/utils/blobToArrayBuffer";
import { generateEncryptionKey } from "@/utils/generateKey";
import { encryptAudio } from "@/components/encryption/encryptAudio";
import { uploadToIPFS } from "@/components/ipfs/ipfsClient";

export default function VideoRecorder() {
  const videoRef = useRef(null);
  const {
    startRecording,
    stopRecording,
    isRecording,
    mediaBlob,
    stream,
    reset,
  } = useMediaRecorder({ video: true });

  const [status, setStatus] = useState("");
  const [cid, setCid] = useState(null);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  const handleUpload = async () => {
    try {
      setStatus("Encrypting...");

      const buffer = await blobToArrayBuffer(mediaBlob);
      const key = await generateEncryptionKey();
      const { encryptedBuffer } = await encryptAudio(buffer, key);

      setStatus("Uploading to IPFS...");
      const res = await uploadToIPFS(encryptedBuffer);

      setCid(res.cid);
      setStatus("Upload complete ✅");
    } catch (e) {
      console.error(e);
      setStatus("Error ❌");
    }
  };

  return (
    <div className="p-6 border rounded-xl max-w-xl">
      <h2 className="text-xl font-semibold mb-4">🎥 Secure Video Recorder</h2>

      <video
        ref={videoRef}
        autoPlay
        muted
        className="w-full rounded mb-3"
      />

      {!isRecording ? (
        <button onClick={startRecording}>Start Recording</button>
      ) : (
        <button onClick={stopRecording}>Stop Recording</button>
      )}

      {mediaBlob && (
        <>
          <video
            controls
            src={URL.createObjectURL(mediaBlob)}
            className="w-full mt-3"
          />

          <button onClick={handleUpload} className="mt-2">
            Encrypt & Upload
          </button>

          <button onClick={reset} className="block text-sm">
            Record again
          </button>
        </>
      )}

      {status && <p>{status}</p>}
      {cid && <p>CID: {cid}</p>}
    </div>
  );
}
