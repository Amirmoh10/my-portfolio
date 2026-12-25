import type { Metadata } from "next";
import { GeistPixelSquare } from "geist/font/pixel/square";
import "./globals.css";

export const metadata: Metadata = {
  title: "Amir",
  description: "Amir's portfolio",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${GeistPixelSquare.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
