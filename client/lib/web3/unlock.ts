// client/lib/web3/unlock.ts
import { walletClient } from "./wallet";
import {
  UNBOUND_STUDIO_ABI,
  UNBOUND_STUDIO_ADDRESS,
} from "./contract";

export async function unlockContent(
  contentId: `0x${string}`,
  price: bigint
) {
  const [account] = await walletClient.requestAddresses();

  return walletClient.writeContract({
      address: UNBOUND_STUDIO_ADDRESS,
      abi: UNBOUND_STUDIO_ABI,
      functionName: "unlock",
      args: [contentId],
      value: price,
      account,
      chain: undefined
  });
}
