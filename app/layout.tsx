import type { Metadata } from "next";
import { Poppins, Fuzzy_Bubbles } from "next/font/google";
import "./globals.css";

import MouseProvider from "./mouseprovider/mouseprovider";
import MousePointer from "./mouseprovider/mousepointer";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: [
    "100",
    "200",
    "300",
    "400",
    "500",
    "600",
    "700",
    "800",
    "900",
  ],
});

const fuzzyBubbles = Fuzzy_Bubbles({
  variable: "--font-fuzzy-bubbles",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Billy English | Software Engineer",
  description: "Software Engineer Portfolio",
  icons: {
    icon: "https://chatgpt.com/s/m_6abaa81a5a088191a87c04919c667a7e"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${fuzzyBubbles.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <MouseProvider>
          <MousePointer />
            {children}
        </MouseProvider>
      </body>
    </html>
  );
}