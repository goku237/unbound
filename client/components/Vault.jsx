"use client";

import { useState } from "react";
import { fetchFromIPFS } from "@/utils/fetchFromIPFS";
import { decryptMedia } from "@/components/encryption/decryptMedia";
import { importKey, base64ToBuf } from "@/utils/crypto";
import { getVault, clearVault } from "@/utils/vault";

function fmtDate(iso) {
  try { return new Date(iso).toLocaleString(); } catch { return ""; }
}

export default function Vault({ refreshKey }) {
  const [items, setItems] = useState(() => getVault());
  const [playing, setPlaying] = useState({}); // id -> {url, status, err}
  // refresh when parent bumps key
  const [lastKey, setLastKey] = useState(refreshKey);
  if (refreshKey !== lastKey) {
    setLastKey(refreshKey);
    setItems(getVault());
  }

  const load = () => setItems(getVault());

  const handlePlay = async (item) => {
    const id = item.id || item.cid;
    setPlaying((p) => ({ ...p, [id]: { status: "loading" } }));
    try {
      const encrypted = await fetchFromIPFS(item.cid);
      const key = await importKey(item.key);
      const iv = base64ToBuf(item.iv);
      const decrypted = await decryptMedia(encrypted, key, iv);
      const blob = new Blob([decrypted], { type: item.mimeType || "application/octet-stream" });
      const url = URL.createObjectURL(blob);
      setPlaying((p) => ({ ...p, [id]: { status: "ready", url } }));
    } catch (e) {
      console.error(e);
      setPlaying((p) => ({ ...p, [id]: { status: "error", err: e?.message || "Failed" } }));
    }
  };

  const handleClear = () => {
    if (!confirm("Clear local vault metadata? (Your IPFS files remain.)")) return;
    clearVault();
    setPlaying({});
    load();
  };

  return (
    <div className="panel" style={{ marginTop: 20 }}>
      <div className="panel-header">
        <div>
          <h2>My recordings</h2>
          <p>Decrypt and play your own recordings using keys stored locally in this browser.</p>
        </div>
        <div style={{display:"flex", gap:8}}>
          <button className="btn btn-ghost btn-sm" onClick={load}>Refresh</button>
          {items.length > 0 && <button className="btn btn-ghost btn-sm" onClick={handleClear}>Clear</button>}
        </div>
      </div>

      {items.length === 0 ? (
        <p className="muted" style={{margin:0, fontSize:"0.9rem"}}>No recordings yet. Record, encrypt, and upload to see them here.</p>
      ) : (
        <div style={{display:"flex", flexDirection:"column", gap:12}}>
          {items.map((item) => {
            const id = item.id || item.cid;
            const st = playing[id];
            return (
              <div key={id} style={{padding: 16, border: "1px solid var(--border)", borderRadius: 12, background: "var(--surface)"}}>
                <div style={{display:"flex", justifyContent:"space-between", gap:12, flexWrap:"wrap", alignItems:"flex-start"}}>
                  <div>
                    <div style={{display:"flex", gap:8, alignItems:"center", marginBottom:6}}>
                      <span className={`pill ${item.kind === "video" ? "" : "purple"}`}>{item.kind || "media"}</span>
                      <span className="muted" style={{fontSize:"0.8rem"}}>{fmtDate(item.createdAt)}</span>
                    </div>
                    <div className="mono" style={{fontSize:"0.75rem"}}>CID: {item.cid}</div>
                  </div>
                  <div style={{display:"flex", gap:8, alignItems:"center"}}>
                    <a className="btn btn-ghost btn-sm" href={`https://gateway.pinata.cloud/ipfs/${item.cid}`} target="_blank" rel="noreferrer">IPFS ?</a>
                    <button className="btn btn-secondary btn-sm" onClick={() => handlePlay(item)} disabled={st?.status === "loading"}>
                      {st?.status === "loading" ? "Decrypting..." : "Decrypt & play"}
                    </button>
                  </div>
                </div>
                {st?.status === "error" && <p className="status-line error" style={{marginTop:10}}>Could not decrypt: {st.err}</p>}
                {st?.status === "ready" && st.url && (
                  <div style={{marginTop:12}}>
                    {item.kind === "video" ? (
                      <video controls src={st.url} style={{width:"100%", borderRadius:10, maxHeight:360, background:"#000"}} />
                    ) : (
                      <audio controls src={st.url} style={{width:"100%"}} />
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
      <p className="note" style={{marginTop:14, marginBottom:0}}>
        Keys are stored only in this browser's local storage for demo convenience. Clearing browser data or switching devices means you'll need the exported key to decrypt.
      </p>
    </div>
  );
}
