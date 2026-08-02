import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hardattsinh Mangrola",
  description:
    "Hardattsinh Mangrola — Computer Science student & developer portfolio.",
  icons: {
    icon: [{ url: "/me.jpg", type: "image/jpeg" }],
    apple: [{ url: "/me.jpg", type: "image/jpeg" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
