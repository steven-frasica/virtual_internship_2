import type { Metadata } from "next";
import StoreProvider from "./store/StoreProvider";
import "./globals.css";
import { Suspense } from "react";
import AuthModal from "./AuthModal";

export const metadata: Metadata = {
  title: "Summarist | Gain more knowledge in less time",
  description: "Discover great book summaries for busy people with Summarist.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full overflow-x-hidden bg-white font-sans leading-[normal]"><Suspense fallback={<p>Loading...</p>}><StoreProvider>{children}<AuthModal /></StoreProvider></Suspense></body>
    </html>
  );
}
