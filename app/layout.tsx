import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "OmniFrame AI — All-in-One 4K Cinema & Studio Suite",
  description: "A single directed workspace for cinema, avatars, voice, and 3D. Create professional AI videos, avatars, and thumbnails.",
  keywords: ["AI Video", "AI Cinema", "AI Avatars", "OmniFrame", "AI Studio", "Video Generation"],
  authors: [{ name: "OmniFrame AI" }],
  viewport: "width=device-width, initial-scale=1.0",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Zero White Flash Theme Script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var theme = localStorage.getItem('omni-theme');
                if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                } else {
                  document.documentElement.classList.remove('dark');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className={`${inter.className} antialiased bg-[#FAF9F6] dark:bg-[#09090B] transition-colors`}>
        {children}
      </body>
    </html>
  );
}
