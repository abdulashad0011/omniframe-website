import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "OmniFrame AI",
  description: "Directed by Intelligence.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <div style={{ position: 'fixed', inset: 0, zIndex: -1, background: 'radial-gradient(circle at 15% 10%, rgba(96, 165, 250, 0.15), transparent 40%), radial-gradient(circle at 85% 20%, rgba(37, 99, 235, 0.1), transparent 40%)' }} />
        {children}
      </body>
    </html>
  );
}
