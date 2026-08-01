import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Agift4u ❤️",
  description: "Made with love.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>

        <div className="heart">❤️</div>
        <div className="heart">💕</div>
        <div className="heart">💖</div>
        <div className="heart">💗</div>

        {children}

      </body>
    </html>
  );
}