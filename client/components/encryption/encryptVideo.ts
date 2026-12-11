// client/components/encryption/encryptVideo.ts

export async function encryptVideo(
  buffer: ArrayBuffer,
  key: CryptoKey
): Promise<{
  encryptedBuffer: ArrayBuffer;
  iv: Uint8Array;
  contentId: `0x${string}`;
}> {
  // Generate IV
  const iv = crypto.getRandomValues(new Uint8Array(12));

  // Encrypt using AES-GCM
  const encryptedBuffer = await crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv,
    },
    key,
    buffer
  );

  // Generate contentId (bytes32) from encrypted data
  const hashBuffer = await crypto.subtle.digest(
    "SHA-256",
    encryptedBuffer
  );

  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hex = hashArray
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

  const contentId = `0x${hex}` as `0x${string}`;

  return {
    encryptedBuffer,
    iv,
    contentId,
  };
}
