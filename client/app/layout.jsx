import "./globals.css";

export const metadata = {
  title: "Unbound Studio",
  description: "Record, encrypt, and own your media with decentralized storage and on-chain access control.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
