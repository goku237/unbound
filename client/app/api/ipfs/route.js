import axios from "axios";

export async function POST(req) {
  try {
    const formData = await req.formData();

    const response = await axios.post(
      "https://api.pinata.cloud/pinning/pinFileToIPFS",
      formData,
      {
        headers: {
          pinata_api_key: process.env.PINATA_API_KEY,
          pinata_secret_api_key: process.env.PINATA_SECRET_API_KEY,
        },
      }
    );

    return Response.json({
      cid: response.data.IpfsHash,
      size: response.data.PinSize,
    });
  } catch (error) {
    console.error("IPFS upload error:", error.response?.data || error.message);
    return new Response("IPFS upload failed", { status: 500 });
  }
}
