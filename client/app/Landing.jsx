"use client";

import Link from "next/link";
import Nav from "@/components/Nav";

const features = [
  { icon: "01", title: "Local-first recording", desc: "Capture audio and video directly in the browser. Your raw media stays on your device until you choose to export it." },
  { icon: "02", title: "Encrypted before upload", desc: "Files are encrypted with AES-GCM in the browser before they ever leave your machine. You hold the key." },
  { icon: "03", title: "Decentralized storage", desc: "Encrypted blobs are pinned to IPFS, so your content isn't locked inside a single company's servers." },
  { icon: "04", title: "On-chain access control", desc: "Register content and gate access with smart contracts. Ownership and permissions are verifiable and programmable." },
];

export default function Landing() {
  return (
    <div className="app-bg">
      <Nav />

      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="eyebrow">Decentralized media studio</div>
              <h1>
                Record it. Encrypt it.<br />
                <span className="grad">Actually own it.</span>
              </h1>
              <p className="hero-lead">
                Unbound Studio lets creators record audio and video, encrypt it client-side,
                store it on IPFS, and control access on-chain. No platform lock-in, no silent
                re-encoding, no mystery ownership.
              </p>
              <div className="hero-actions">
                <Link href="/dashboard" className="btn btn-primary">Open Studio</Link>
                <a href="#features" className="btn btn-secondary">See how it works</a>
              </div>
              <div className="hero-meta">
                <span><span className="dot"></span>Client-side AES-256-GCM</span>
                <span><span className="dot" style={{background:"var(--accent-2)", boxShadow:"0 0 0 4px rgba(34,211,238,0.12)"}}></span>IPFS + Polygon Amoy</span>
              </div>
            </div>

            <div className="hero-panel">
              <div className="panel-kicker">The flow</div>
              <ul className="flow-list">
                <li>
                  <span className="flow-num">1</span>
                  <div><strong>Record locally</strong><p>High-quality audio/video capture in your browser.</p></div>
                </li>
                <li>
                  <span className="flow-num">2</span>
                  <div><strong>Encrypt on device</strong><p>AES-GCM encryption happens before upload. The key stays with you.</p></div>
                </li>
                <li>
                  <span className="flow-num">3</span>
                  <div><strong>Pin to IPFS</strong><p>The encrypted blob is stored on decentralized storage.</p></div>
                </li>
                <li>
                  <span className="flow-num">4</span>
                  <div><strong>Register on-chain</strong><p>Set a price and gate access with a smart contract.</p></div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section id="features" className="section">
          <div className="container">
            <div className="section-header">
              <h2>Built for creators who want control</h2>
              <p>A simple studio workflow backed by real cryptography and decentralized infrastructure.</p>
            </div>
            <div className="features-grid">
              {features.map((f) => (
                <div className="feature-card" key={f.title}>
                  <div className="feature-icon">{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container">
            <div className="panel" style={{padding: 32}}>
              <div className="section-header" style={{marginBottom: 0}}>
                <h2>Why "Unbound"?</h2>
                <p>
                  Most creator tools own the pipeline: your uploads, your distribution, your monetization rules.
                  Unbound Studio flips that. You record, you encrypt, you store, you decide who gets access.
                  The contract enforces it � not a platform's terms of service.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <h3>Unbound Studio</h3>
              <p>A decentralized recording studio that puts creators back in control of their media.</p>
            </div>
            <div>
              <h4>Product</h4>
              <ul>
                <li><Link href="/dashboard">Open Studio</Link></li>
                <li><a href="#features">Features</a></li>
              </ul>
            </div>
            <div id="contact">
              <h4>Project</h4>
              <ul>
                <li><span className="muted">Built on IPFS + Polygon</span></li>
                <li><span className="muted">Client-side encryption</span></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>� {new Date().getFullYear()} Unbound Studio</span>
            <span>Your media. Your keys. Your rules.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
