import type { Metadata } from "next";
import "./globals.css";
import Providers from "../src/Providers";

export const metadata: Metadata = {
  title: "Next Tailwind RTK Starter",
  description: "Starter template with Next.js, Tailwind CSS and Redux Toolkit",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
