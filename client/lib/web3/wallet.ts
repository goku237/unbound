import { createWalletClient, custom } from "viem";
import { polygonAmoy } from "viem/chains";

export function getWalletClient() {
  if (typeof window === "undefined" || !(window as any).ethereum) {
    throw new Error("Wallet not available");
  }
  return createWalletClient({
    chain: polygonAmoy,
    transport: custom((window as any).ethereum),
  });
}

export async function getWalletAddress() {
  const client = getWalletClient();
  const [address] = await client.requestAddresses();
  return address;
}
