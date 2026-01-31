export async function encryptAudio(arrayBuffer, key) {
  if (!arrayBuffer || !key) {
    throw new Error("Missing buffer or encryption key");
  }

  const iv = crypto.getRandomValues(new Uint8Array(12)); // 96-bit IV

  const encryptedBuffer = await crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv,
    },
    key,
    arrayBuffer
  );

  return {
    encryptedBuffer,
    iv,
  };
}
