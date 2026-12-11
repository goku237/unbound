"use client";

import { useEffect, useRef, useState } from "react";
import { useRecorder } from "@/hooks/useRecorder";

function fmtTime(s) {
  const m = Math.floor(s / 60).toString().padStart(2, "0");
  const sec = (s % 60).toString().padStart(2, "0");
  return `${m}:${sec}`;
}

export default function AudioRecorder() {
  const { startRecording, stopRecording, isRecording, audioBlob, resetRecording, error } = useRecorder();
  const [url, setUrl] = useState(null);
  const [seconds, setSeconds] = useState(0);
  const timerRef = useRef(null);
  const urlRef = useRef(null);

  useEffect(() => {
    if (isRecording) { setSeconds(0); timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000); }
    else clearInterval(timerRef.current);
    return () => clearInterval(timerRef.current);
  }, [isRecording]);

  useEffect(() => {
    if (audioBlob) {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      const u = URL.createObjectURL(audioBlob);
      urlRef.current = u; setUrl(u);
    } else {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      urlRef.current = null; setUrl(null);
    }
    return () => { if (urlRef.current) URL.revokeObjectURL(urlRef.current); };
  }, [audioBlob]);

  return (
    <div className="recorder">
      <div className="recorder-preview audio">
        {isRecording ? (
          <div style={{textAlign:"center"}}>
            <div className="live-badge"><span className="live-dot"></span>Recording</div>
            <div style={{fontSize: 40, marginBottom: 8, color: "#c4b5fd"}}>?</div>
            <div className="timer">{fmtTime(seconds)}</div>
          </div>
        ) : url ? (
          <div style={{width:"100%", padding: 24}}>
            <p className="muted" style={{margin:"0 0 10px", fontSize:"0.82rem"}}>Recording ready</p>
            <audio className="audio-player" controls src={url} />
          </div>
        ) : (
          <div className="recorder-idle">
            <div className="mic-icon">??</div>
            <p>Click start to record audio.</p>
          </div>
        )}
      </div>
      <div className="controls">
        {!isRecording ? (
          <button className="btn btn-primary" onClick={startRecording}>Start recording</button>
        ) : (
          <button className="btn btn-danger" onClick={stopRecording}>Stop</button>
        )}
        {audioBlob && !isRecording && <button className="btn btn-ghost" onClick={resetRecording}>Discard</button>}
        {isRecording && <span className="timer">{fmtTime(seconds)}</span>}
      </div>
      {error && <div className="status-line error">{error}</div>}
    </div>
  );
}
