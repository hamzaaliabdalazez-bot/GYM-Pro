import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata = {
  title: "GYM PRO | Premium Fitness Center",
  description:
    "Transform your body with GYM PRO - Premium fitness training, expert coaches, and world-class facilities.",
  keywords: ["gym", "fitness", "training", "workout", "health"],
  openGraph: {
    title: "GYM PRO | Premium Fitness Center",
    description: "Transform your body with premium fitness training and expert coaches.",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050505",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-[#050505] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
