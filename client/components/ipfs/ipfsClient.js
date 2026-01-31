import axios from "axios";

const PINATA_API_URL = "https://api.pinata.cloud/pinning/pinFileToIPFS";

export async function uploadToIPFS(encryptedBuffer) {
  const blob = new Blob([encryptedBuffer], {
    type: "application/octet-stream",
  });

  const formData = new FormData();
  formData.append("file", blob, "encrypted-audio.bin");

  const res = await fetch("/api/ipfs", {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    throw new Error("IPFS upload failed");
  }

  return await res.json();
}
