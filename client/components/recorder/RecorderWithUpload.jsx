"use client";

import { useEffect, useRef, useState } from "react";
import { useRecorder } from "@/hooks/useRecorder";
import { blobToArrayBuffer } from "@/utils/blobToArrayBuffer";
import { generateEncryptionKey } from "@/utils/generateKey";
import { encryptAudio } from "@/components/encryption/encryptAudio";
import { uploadToIPFS } from "@/components/ipfs/ipfsClient";
import { exportKey, bufToBase64 } from "@/utils/crypto";
import { saveVaultItem } from "@/utils/vault";
import { keccak256, toHex, parseEther } from "viem";
import { registerContent } from "@/lib/web3/register";

function fmtTime(s) {
  const m = Math.floor(s / 60).toString().padStart(2, "0");
  const sec = (s % 60).toString().padStart(2, "0");
  return `${m}:${sec}`;
}

export default function RecorderWithUpload({ onUploaded, onVaultChange }) {
  const { startRecording, stopRecording, isRecording, audioBlob, resetRecording, error } = useRecorder();
  const [status, setStatus] = useState("idle");
  const [msg, setMsg] = useState("");
  const [cid, setCid] = useState(null);
  const [contentId, setContentId] = useState(null);
  const [busy, setBusy] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const timerRef = useRef(null);
  const audioUrlRef = useRef(null);
  const [audioUrl, setAudioUrl] = useState(null);

  useEffect(() => {
    if (isRecording) {
      setSeconds(0);
      timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isRecording]);

  useEffect(() => {
    if (audioBlob) {
      if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
      const u = URL.createObjectURL(audioBlob);
      audioUrlRef.current = u;
      setAudioUrl(u);
    } else {
      if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
      setAudioUrl(null);
    }
    return () => { if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current); };
  }, [audioBlob]);

  const handleUpload = async () => {
    const start = performance.now();
    try {
      if (!audioBlob) return;
      setBusy(true);
      setStatus("encrypting");
      setMsg("Encrypting locally (AES-256-GCM)...");

      const buffer = await blobToArrayBuffer(audioBlob);
      const key = await generateEncryptionKey();
      const { encryptedBuffer, iv } = await encryptAudio(buffer, key);

      setStatus("uploading");
      setMsg("Uploading encrypted blob to IPFS...");
      const result = await uploadToIPFS(encryptedBuffer);
      setCid(result.cid);

      const cId = keccak256(toHex(result.cid));
      setContentId(cId);

      setStatus("registering");
      setMsg("Registering content on-chain (confirm in wallet)...");
      await registerContent(cId, result.cid, parseEther("0.01"));

      const keyStr = await exportKey(key);
      const ivStr = bufToBase64(iv);
      saveVaultItem({
        kind: "audio",
        cid: result.cid,
        contentId: cId,
        key: keyStr,
        iv: ivStr,
        mimeType: "audio/webm",
        createdAt: new Date().toISOString(),
        size: result.size,
      });
      onVaultChange && onVaultChange();

      const uploadTime = Math.max(1, Math.round((performance.now() - start) / 1000));
      onUploaded && onUploaded(cId, result.cid, uploadTime, true);
      setStatus("done");
      setMsg("Encrypted, stored, and registered on-chain.");
    } catch (err) {
      console.error(err);
      const m = err?.shortMessage || err?.message || "Something went wrong";
      setStatus("error");
      setMsg(m.includes("User rejected") ? "Transaction rejected in wallet." : `Error: ${m}`);
      const uploadTime = Math.max(1, Math.round((performance.now() - start) / 1000));
      onUploaded && onUploaded(null, null, uploadTime, false);
    } finally {
      setBusy(false);
    }
  };

  const reset = () => { resetRecording(); setStatus("idle"); setMsg(""); setCid(null); setContentId(null); setSeconds(0); };

  return (
    <div className="recorder">
      <div className="recorder-preview audio">
        {isRecording ? (
          <>
            <div className="live-badge"><span className="live-dot"></span>Recording</div>
            <div style={{textAlign:"center"}}>
              <div style={{fontSize: 40, marginBottom: 8, color: "#c4b5fd"}}>?</div>
              <div className="timer">{fmtTime(seconds)}</div>
              <p className="muted" style={{margin:"6px 0 0", fontSize: "0.82rem"}}>Microphone is live</p>
            </div>
          </>
        ) : audioUrl ? (
          <div style={{width:"100%", padding: 24}}>
            <p className="muted" style={{margin:"0 0 10px", fontSize:"0.82rem"}}>Recording ready</p>
            <audio className="audio-player" controls src={audioUrl} />
          </div>
        ) : (
          <div className="recorder-idle">
            <div className="mic-icon">??</div>
            <p>Record audio locally in your browser.</p>
          </div>
        )}
      </div>

      <div className="controls">
        {!isRecording ? (
          <button className="btn btn-primary" onClick={startRecording} disabled={busy}>Start recording</button>
        ) : (
          <button className="btn btn-danger" onClick={stopRecording}>Stop recording</button>
        )}
        {audioBlob && !isRecording && (
          <>
            <button className="btn btn-secondary" onClick={handleUpload} disabled={busy}>
              {busy ? "Working..." : "Encrypt & upload"}
            </button>
            <button className="btn btn-ghost" onClick={reset} disabled={busy}>Discard</button>
          </>
        )}
        {isRecording && <span className="timer">{fmtTime(seconds)}</span>}
      </div>

      {error && <div className="status-line error">{error}</div>}
      {msg && <div className={`status-line ${status === "error" ? "error" : status === "done" ? "success" : "warn"}`}>{msg}</div>}

      {cid && (
        <div className="result-box">
          <div className="result-row">
            <div>
              <div className="result-label">IPFS CID</div>
              <div className="mono">{cid}</div>
            </div>
            <a className="btn btn-ghost btn-sm" href={`https://gateway.pinata.cloud/ipfs/${cid}`} target="_blank" rel="noreferrer">View on IPFS ?</a>
          </div>
          {contentId && (
            <div>
              <div className="result-label">Content ID (on-chain)</div>
              <div className="mono" style={{fontSize: "0.72rem"}}>{contentId}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
