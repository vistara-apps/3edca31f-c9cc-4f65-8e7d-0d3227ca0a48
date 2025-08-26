
import "@coinbase/onchainkit/styles.css";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const URL = process.env.NEXT_PUBLIC_URL || "http://localhost:3000";
  return {
    title: "Gas Saver - Navigate Crypto Fees",
    description: "Navigate crypto transaction fees like a pro with real-time estimates and fee optimization.",
    other: {
      "fc:frame": JSON.stringify({
        version: "next",
        imageUrl: `${URL}/hero-image.png`,
        button: {
          title: "Launch Gas Saver",
          action: {
            type: "launch_frame",
            name: "Gas Saver",
            url: URL,
            splashImageUrl: `${URL}/splash.png`,
            splashBackgroundColor: "#f0f4f8",
          },
        },
      }),
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-bg">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
