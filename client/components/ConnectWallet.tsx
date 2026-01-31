"use client";

import { walletClient } from "@/lib/web3/wallet";
import React from "react";
import { useState } from "react";

export default function ConnectWallet() {
  const [address, setAddress] = useState<string | null>(null);

  async function connect() {
    const [addr] = await walletClient.requestAddresses();
    setAddress(addr);
  }

  return (
    <button
      onClick={connect}
      className="px-4 py-2 bg-purple-600 text-white rounded"
    >
      {address ? `Connected: ${address.slice(0, 6)}…` : "Connect Wallet"}
    </button>
  );
}
