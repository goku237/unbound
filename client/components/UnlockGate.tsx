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
      const user = await getWalletAddress();
      const access = await hasAccess(contentId, user);
      const hasAccessBool = typeof access === "boolean" ? access : false;
      setUnlocked(hasAccessBool);
      setLoading(false);
      if (hasAccessBool) onUnlocked();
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
