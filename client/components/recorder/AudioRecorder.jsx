"use client";

import { useEffect, useState } from "react";
import { useRecorder } from "@/hooks/useRecorder";

export default function AudioRecorder() {
  const {
    startRecording,
    stopRecording,
    isRecording,
    audioBlob,
    resetRecording,
  } = useRecorder();

  const [audioURL, setAudioURL] = useState(null);

  useEffect(() => {
    if (audioBlob) {
      const url = URL.createObjectURL(audioBlob);
      setAudioURL(url);
    }
  }, [audioBlob]);

  return (
    <div className="p-6 border rounded-xl w-full max-w-md">
      <h2 className="text-xl font-semibold mb-4">🎙 Record Audio</h2>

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

      {audioURL && (
        <div className="mt-4">
          <audio controls src={audioURL} />
          <button
            onClick={resetRecording}
            className="mt-2 text-sm text-gray-500 underline"
          >
            Record again
          </button>
        </div>
      )}
    </div>
  );
}
