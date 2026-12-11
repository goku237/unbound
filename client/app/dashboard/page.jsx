"use client";

import { useState } from "react";
import Nav from "@/components/Nav";
import RecorderWithUpload from "@/components/recorder/RecorderWithUpload";
import VideoRecorder from "@/components/recorder/VideoRecorder";
import Vault from "@/components/Vault";

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, ok: 0, fail: 0, times: [] });
  const [vaultKey, setVaultKey] = useState(0);

  const handleUploaded = (_contentId, _cid, uploadTime = 0, success = true) => {
    setStats((s) => ({
      total: s.total + 1,
      ok: s.ok + (success ? 1 : 0),
      fail: s.fail + (success ? 0 : 1),
      times: [...s.times, uploadTime].slice(-20),
    }));
  };

  const avg = stats.times.length ? Math.round(stats.times.reduce((a, b) => a + b, 0) / stats.times.length) : 0;
  const rate = stats.total ? Math.round((stats.ok / stats.total) * 100) : 100;

  return (
    <div className="app-bg">
      <Nav />
      <main className="container">
        <div className="page-head">
          <div>
            <h1>Studio</h1>
            <p>Record, encrypt, store on IPFS, and register access on-chain.</p>
          </div>
          <div style={{display:"flex", gap:10, alignItems:"center", flexWrap:"wrap"}}>
            <span className="pill purple">Polygon Amoy</span>
            <span className="pill">AES-256-GCM</span>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-label">Recordings this session</div>
            <div className="stat-value accent">{stats.total}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Successful uploads</div>
            <div className="stat-value">{stats.ok}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Avg. processing time</div>
            <div className="stat-value">{avg}<span style={{fontSize:"0.9rem", color:"var(--muted)", marginLeft:4}}>s</span></div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Success rate</div>
            <div className="stat-value" style={{color: rate === 100 ? "var(--success)" : "var(--warn)"}}>{rate}%</div>
          </div>
        </div>

        <div className="studio-grid">
          <section className="panel">
            <div className="panel-header">
              <div>
                <h2>Audio recorder</h2>
                <p>Capture audio, encrypt it, then pin to IPFS.</p>
              </div>
              <span className="pill purple">0.01 MATIC</span>
            </div>
            <RecorderWithUpload onUploaded={handleUploaded} onVaultChange={() => setVaultKey((k) => k + 1)} />
          </section>

          <section className="panel">
            <div className="panel-header">
              <div>
                <h2>Video recorder</h2>
                <p>Capture video + audio, encrypt it, then pin to IPFS.</p>
              </div>
              <span className="pill">0.02 MATIC</span>
            </div>
            <VideoRecorder onUploaded={handleUploaded} onVaultChange={() => setVaultKey((k) => k + 1)} />
          </section>
        </div>

        <Vault refreshKey={vaultKey} />

        <div className="panel" style={{margin: "20px 0 60px"}}>
          <div className="panel-header" style={{marginBottom: 8}}>
            <div>
              <h2>How this works</h2>
              <p>What happens when you hit �Encrypt &amp; upload�.</p>
            </div>
          </div>
          <div style={{display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))", gap:16}}>
            {[
              ["1. Encrypt", "Your recording is encrypted in the browser with AES-256-GCM. The key is generated locally."],
              ["2. Store", "The encrypted blob is uploaded to IPFS via Pinata. Only ciphertext leaves your device."],
              ["3. Register", "The content ID and CID are registered on Polygon Amoy so access can be gated on-chain."],
              ["4. Unlock", "You (or buyers) can unlock access on-chain; use the locally saved key to decrypt and play."],
            ].map(([t,d]) => (
              <div key={t} style={{padding:16, background:"var(--surface)", border:"1px solid var(--border)", borderRadius:12}}>
                <div style={{fontWeight:700, marginBottom:6, fontSize:"0.95rem"}}>{t}</div>
                <div className="muted" style={{fontSize:"0.85rem", lineHeight:1.7}}>{d}</div>
              </div>
            ))}
          </div>
          <p className="note" style={{marginTop:16, marginBottom:0}}>
            Note: on-chain registration/unlock requires MetaMask connected to Polygon Amoy and a small amount of test MATIC. IPFS upload uses the configured Pinata key.
          </p>
        </div>
      </main>
    </div>
  );
}
