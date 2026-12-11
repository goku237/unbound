"use client";

import Nav from "@/components/Nav";
import AudioRecorder from "@/components/recorder/AudioRecorder";

export default function RecordPage() {
  return (
    <div className="app-bg">
      <Nav />
      <main className="container" style={{ padding: "40px 0 60px", maxWidth: 720 }}>
        <div className="page-head" style={{ paddingTop: 0 }}>
          <div>
            <h1>Quick audio recorder</h1>
            <p>Record audio locally. For encryption + IPFS upload, use the Studio.</p>
          </div>
        </div>
        <div className="panel">
          <AudioRecorder />
        </div>
      </main>
    </div>
  );
}
