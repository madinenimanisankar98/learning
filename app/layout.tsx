import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI PERSONAL LEARNING ASSISTANT",
  description: "Learn Smarter. Understand Better. Practice More.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
