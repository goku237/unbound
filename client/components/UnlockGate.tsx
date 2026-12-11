"use client";

import { useEffect, useState } from "react";
import { getWalletAddress } from "@/lib/web3/wallet";
import { hasAccess } from "@/lib/web3/access";
import { unlockContent } from "@/lib/web3/unlock";
import React from "react";

type Props = {
  contentId: `0x${string}`;
  price: bigint;
  onUnlocked: () => void;
};

export default function UnlockGate({
  contentId,
  price,
  onUnlocked,
}: Props) {
  const [loading, setLoading] = useState(true);
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const user = await getWalletAddress();
        let access = false;
        try {
          access = await hasAccess(contentId, user);
        } catch (err) {
          // If contract reverts (content not found), treat as no access
          access = false;
        }
        const hasAccessBool = typeof access === "boolean" ? access : false;
        setUnlocked(hasAccessBool);
        if (hasAccessBool) onUnlocked();
      } finally {
        setLoading(false);
      }
    })();
  }, [contentId, onUnlocked]);

  if (loading) return <p>Checking access…</p>;
  if (unlocked) return null;

  return (
    <button
      onClick={async () => {
        await unlockContent(contentId, price);
        setUnlocked(true);
        onUnlocked();
      }}
    >
      Unlock
    </button>
  );
}
