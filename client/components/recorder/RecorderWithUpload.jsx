"use client";

import { useState } from "react";
import { useRecorder } from "@/hooks/useRecorder";
import { blobToArrayBuffer } from "@/utils/blobToArrayBuffer";
import { generateEncryptionKey } from "@/utils/generateKey";
import { encryptAudio } from "@/components/encryption/encryptAudio";
import { uploadToIPFS } from "@/components/ipfs/ipfsClient";

import { keccak256, toHex, parseEther } from "viem";
import { registerContent } from "@/lib/web3/register";

export default function RecorderWithUpload({ onUploaded }) {
  const {
    startRecording,
    stopRecording,
    isRecording,
    audioBlob,
    resetRecording,
  } = useRecorder();

  const [status, setStatus] = useState("idle");
  const [cid, setCid] = useState(null);

  const handleUpload = async () => {
    try {
      if (!audioBlob) return;

      setStatus("Encrypting...");

      // 1. Convert blob → buffer
      const buffer = await blobToArrayBuffer(audioBlob);

      // 2. Generate AES key
      const key = await generateEncryptionKey();

      // 3. Encrypt audio
      const { encryptedBuffer } = await encryptAudio(buffer, key);

      setStatus("Uploading to IPFS...");

      // 4. Upload encrypted data to IPFS
      const result = await uploadToIPFS(encryptedBuffer);

      setCid(result.cid);

      // 5. Generate bytes32 contentId
      const contentId = keccak256(
        toHex(result.cid)
      );

      setStatus("Registering on blockchain...");

      // 6. Register content on-chain
      await registerContent(
        contentId,
        result.cid,
        parseEther("0.01")
      );

      // 7. Notify page
      onUploaded(contentId, result.cid);

      setStatus("Upload & registration complete ✅");
    } catch (err) {
      console.error(err);
      setStatus("Error occurred ❌");
    }
  };

  return (
    <div className="p-6 border rounded-xl w-full max-w-md">
      <h2 className="text-xl font-semibold mb-4">
        🎙 Secure Audio Recorder
      </h2>

      {!isRecording ? (
        <button
          onClick={startRecording}
          className="px-4 py-2 bg-green-600 text-white rounded"
        >
          Start Recording
        </button>
      ) : (
        <button
          onClick={stopRecording}
          className="px-4 py-2 bg-red-600 text-white rounded"
        >
          Stop Recording
        </button>
      )}

      {audioBlob && (
        <div className="mt-4 space-y-2">
          <audio controls src={URL.createObjectURL(audioBlob)} />

          <button
            onClick={handleUpload}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Encrypt & Upload
          </button>

          <button
            onClick={resetRecording}
            className="block text-sm text-gray-500 underline"
          >
            Record again
          </button>
        </div>
      )}

      {status !== "idle" && (
        <p className="mt-3 text-sm text-gray-600">
          {status}
        </p>
      )}

      {cid && (
        <p className="mt-2 text-sm break-all">
          <strong>CID:</strong> {cid}
        </p>
      )}
    </div>
  );
}
