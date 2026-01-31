export async function generateEncryptionKey() {
  return await crypto.subtle.generateKey(
    {
      name: "AES-GCM",
      length: 256,
    },
    true, // extractable (you may export later if needed)
    ["encrypt", "decrypt"]
  );
}
