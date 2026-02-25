import type { Metadata } from "next";
import "@/styles/globals.css";
import ClientLayout from "./client-layout";

export const metadata: Metadata = {
  title: "Technosprint Info Solutions | IT Solutions & Digital Transformation",
  description:
    "Empowering businesses with cutting-edge technology solutions — web development, cloud services, AI, cybersecurity, and digital strategy.",
  keywords: [
    "IT Solutions",
    "Web Development",
    "Cloud Services",
    "Digital Transformation",
    "Cybersecurity",
    "AI Solutions",
    "Technosprint",
  ],
  openGraph: {
    title: "Technosprint Info Solutions",
    description: "Building Digital Solutions That Drive Growth",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;700&family=Syne:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-textPrimary antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
