export async function fetchFromIPFS(cid) {
  const res = await fetch(`https://gateway.pinata.cloud/ipfs/${cid}`);
  if (!res.ok) throw new Error("Failed to fetch from IPFS");

  return await res.arrayBuffer();
}
