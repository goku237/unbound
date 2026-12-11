import { createPublicClient, createWalletClient, custom, http } from "viem";
import { polygonAmoy } from "viem/chains";

export function getPublicClient() {
  if (typeof window !== "undefined" && (window as any).ethereum) {
    return createPublicClient({
      chain: polygonAmoy,
      transport: custom((window as any).ethereum),
    });
  }
  return createPublicClient({
    chain: polygonAmoy,
    transport: http(),
  });
}

export function getWalletClient() {
  if (typeof window === "undefined" || !(window as any).ethereum) {
    throw new Error("Wallet not available");
  }
  return createWalletClient({
    chain: polygonAmoy,
    transport: custom((window as any).ethereum),
  });
}
