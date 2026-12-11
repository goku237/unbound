import { getWalletClient } from "./wallet";
import {
  UNBOUND_STUDIO_ABI,
  UNBOUND_STUDIO_ADDRESS,
} from "./contract";

export async function registerContent(
  contentId: `0x${string}`,
  cid: string,
  price: bigint
) {
  const walletClient = getWalletClient();
  const [account] = await walletClient.requestAddresses();

  return walletClient.writeContract({
      address: UNBOUND_STUDIO_ADDRESS,
      abi: UNBOUND_STUDIO_ABI,
      functionName: "registerContent",
      args: [contentId, cid, price],
      account,
      chain: undefined
  });
}
