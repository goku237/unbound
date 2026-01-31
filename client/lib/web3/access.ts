import { publicClient } from "./publicClient";
import {
  UNBOUND_STUDIO_ABI,
  UNBOUND_STUDIO_ADDRESS,
} from "./contract";

export async function hasAccess(
  contentId: `0x${string}`,
  user: `0x${string}`
) {
  return publicClient.readContract({
      address: UNBOUND_STUDIO_ADDRESS,
      abi: UNBOUND_STUDIO_ABI,
      functionName: "hasAccess",
      args: [contentId, user],
      authorizationList: undefined
  });
}
