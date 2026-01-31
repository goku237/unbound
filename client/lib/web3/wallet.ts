import { createWalletClient, custom } from "viem";
import { polygonAmoy } from "viem/chains";

export const walletClient = createWalletClient({
  chain: polygonAmoy,
  transport: custom((window as any).ethereum),
});

export async function getWalletAddress() {
  const [address] = await walletClient.requestAddresses();
  return address;
}
