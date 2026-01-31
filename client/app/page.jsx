"use client";

import { useState } from "react";
import RecorderWithUpload from "@/components/recorder/RecorderWithUpload";
import VideoRecorder from "@/components/recorder/VideoRecorder";
import UnlockGate from "@/components/UnlockGate";
import { parseEther } from "viem";

export default function Home() {
  const [audioContentId, setAudioContentId] = useState(null);
  const [videoContentId, setVideoContentId] = useState(null);

  return (
    <main style={{ padding: 20 }}>
      <h1>🔐 Unbound Studio</h1>

      {/* 🎙 AUDIO SECTION */}
      <section style={{ marginBottom: 40 }}>
        <h2>Secure Audio Recorder</h2>

        <RecorderWithUpload
          onUploaded={(contentId, cid) => {
            // contentId is bytes32 used by the contract
            // cid is the IPFS CID (kept for future playback)
            setAudioContentId(contentId);
          }}
        />

        {audioContentId && (
          <UnlockGate
            contentId={audioContentId}
            price={parseEther("0.01")}
            onUnlocked={() =>
              console.log("Audio unlocked → decrypt & play")
            }
          />
        )}
      </section>

      <hr />

      {/* 🎥 VIDEO SECTION */}
      <section style={{ marginTop: 40 }}>
        <h2>Secure Video Recorder</h2>

        <VideoRecorder />

        {/* later you can add video unlock the same way */}
      </section>
    </main>
  );
}
