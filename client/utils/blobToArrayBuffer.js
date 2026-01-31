export async function blobToArrayBuffer(blob) {
  if (!blob) {
    throw new Error("No blob provided");
  }

  return await blob.arrayBuffer();
}
