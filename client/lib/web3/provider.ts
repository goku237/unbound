import { createPublicClient, createWalletClient, custom } from "viem";
import { polygonAmoy } from "viem/chains";

export const publicClient = createPublicClient({
  chain: polygonAmoy,
  transport: custom((window as any).ethereum),
});

export const walletClient = createWalletClient({
  chain: polygonAmoy,
  transport: custom((window as any).ethereum),
});
