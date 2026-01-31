export async function decryptMedia(encryptedBuffer, key, iv) {
  if (!encryptedBuffer || !key || !iv) {
    throw new Error("Missing encrypted data, key, or IV");
  }

  const decryptedBuffer = await crypto.subtle.decrypt(
    {
      name: "AES-GCM",
      iv,
    },
    key,
    encryptedBuffer
  );

  return decryptedBuffer;
}
