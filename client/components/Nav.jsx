"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getWalletAddress } from "@/lib/web3/wallet";

export default function Nav() {
  const path = usePathname();
  const [address, setAddress] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const eth = typeof window !== "undefined" ? window.ethereum : null;
    if (!eth?.selectedAddress) return;
    setAddress(eth.selectedAddress);
  }, []);

  async function connect() {
    try {
      setBusy(true);
      const addr = await getWalletAddress();
      setAddress(addr);
    } catch (e) {
      console.error(e);
      alert("Wallet connection failed. Make sure MetaMask is installed.");
    } finally {
      setBusy(false);
    }
  }

  const short = address ? `${address.slice(0, 6)}...${address.slice(-4)}` : null;

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link href="/" className="brand">
          <span className="brand-mark">U</span>
          <span>Unbound Studio</span>
        </Link>
        <nav className="nav-links">
          <Link href="/" className={`nav-link ${path === "/" ? "active" : ""}`}>Home</Link>
          <Link href="/dashboard" className={`nav-link ${path === "/dashboard" ? "active" : ""}`}>Studio</Link>
          <a href="/#features" className="nav-link">Features</a>
          <button className="btn btn-secondary btn-sm" onClick={connect} disabled={busy}>
            {short ? short : busy ? "Connecting..." : "Connect Wallet"}
          </button>
        </nav>
      </div>
    </header>
  );
}
