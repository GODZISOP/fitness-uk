import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import CoachChatbot from "./components/CoachChatbot";
import LeadCapturePopup from "./components/LeadCapturePopup";
import MerchLaunchWidget from "./components/MerchLaunchWidget";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: 'swap',
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: 'swap',
});

export const metadata = {
  title: "World Fitness Zone",
  description: "Build the strongest version of you with personalized fitness coaching.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo.png", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/logo-compressed.webp" as="image" />
        <link rel="preload" href="/dumbbell-frames/ezgif-frame-001.png" as="image" />
      </head>
      <body className={`${inter.variable} ${outfit.variable}`}>
        <div className="site-root-shell">
          {children}
        </div>
        <LeadCapturePopup />
        <MerchLaunchWidget />
        <CoachChatbot />
      </body>
    </html>
  );
}
